-- CSV/Excel импорты: сұрақтарды бірден тестке қосу.
-- Әр жолда (міндетті емес):
--   test_title    — тест атауы (бос болса: "<тақырып> — тақырыптық тест")
--   test_category — topic | section | unt_variant (бос болса: topic)
--   section_title — section тесттері үшін бөлім атауы
-- Атауы, санаты және тақырыбы сәйкес келетін тест бар болса — сұрақтар соның соңына қосылады,
-- жоқ болса — жаңа жарияланған тест құрылады.

CREATE OR REPLACE FUNCTION public.admin_bulk_import_into_tests(
  p_items JSONB,
  p_attach BOOLEAN DEFAULT TRUE
)
RETURNS JSONB AS $$
DECLARE
  v_item JSONB;
  v_qid UUID;
  v_count INT := 0;
  v_category TEXT;
  v_title TEXT;
  v_topic_id UUID;
  v_test_topic_id UUID;
  v_section TEXT;
  v_test_id UUID;
  v_next_order INT;
  v_tests JSONB := '{}'::JSONB;
  v_key TEXT;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Access denied: admin only';
  END IF;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    v_topic_id := (v_item->>'topic_id')::UUID;

    v_qid := public.admin_upsert_question(
      NULL,
      (v_item->>'subject_id')::UUID,
      v_topic_id,
      COALESCE(v_item->>'question_type', 'single_choice'),
      COALESCE(v_item->>'difficulty', 'medium'),
      v_item->>'prompt',
      v_item->>'code_snippet',
      NULL,
      v_item->>'explanation',
      COALESCE((v_item->>'points')::INT, 1),
      COALESCE((v_item->>'is_published')::BOOLEAN, TRUE),
      v_item->'options'
    );
    v_count := v_count + 1;

    IF NOT p_attach THEN
      CONTINUE;
    END IF;

    v_category := COALESCE(NULLIF(trim(v_item->>'test_category'), ''), 'topic');
    IF v_category NOT IN ('topic', 'section', 'unt_variant') THEN
      v_category := 'topic';
    END IF;

    v_title := NULLIF(trim(v_item->>'test_title'), '');
    IF v_title IS NULL THEN
      IF v_category <> 'topic' THEN
        RAISE EXCEPTION 'test_title міндетті: % санатындағы тест үшін атау жазыңыз', v_category;
      END IF;
      SELECT title || ' — тақырыптық тест' INTO v_title
      FROM public.topics WHERE id = v_topic_id;
    END IF;

    v_test_topic_id := CASE WHEN v_category = 'topic' THEN v_topic_id ELSE NULL END;
    v_section := CASE WHEN v_category = 'section'
                      THEN NULLIF(trim(v_item->>'section_title'), '') ELSE NULL END;

    SELECT id INTO v_test_id
    FROM public.tests
    WHERE title = v_title
      AND test_category = v_category
      AND topic_id IS NOT DISTINCT FROM v_test_topic_id
    ORDER BY created_at
    LIMIT 1;

    IF v_test_id IS NULL THEN
      INSERT INTO public.tests (
        subject_id, topic_id, title, description, duration_minutes,
        passing_score, is_published, created_by, test_category, section_title
      )
      VALUES (
        (v_item->>'subject_id')::UUID, v_test_topic_id, v_title, NULL,
        CASE WHEN v_category = 'unt_variant' THEN 60 ELSE 30 END,
        60, TRUE, auth.uid(), v_category, v_section
      )
      RETURNING id INTO v_test_id;
    END IF;

    SELECT COALESCE(MAX(sort_order), 0) + 1 INTO v_next_order
    FROM public.test_questions WHERE test_id = v_test_id;

    INSERT INTO public.test_questions (test_id, question_id, sort_order)
    VALUES (v_test_id, v_qid, v_next_order)
    ON CONFLICT (test_id, question_id) DO NOTHING;

    v_key := v_title;
    v_tests := jsonb_set(
      v_tests, ARRAY[v_key],
      to_jsonb(COALESCE((v_tests->>v_key)::INT, 0) + 1)
    );
  END LOOP;

  RETURN jsonb_build_object('imported', v_count, 'tests', v_tests);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
