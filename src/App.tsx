import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'

type Slide = {
  id: number
  type: 'cover' | 'intro' | 'prompt' | 'closing'
  number?: number
  title: string
  subtitle?: string
  tagline?: string
  task?: string
  prompt?: string
  result?: string
}

const SLIDES: Slide[] = [
  {
    id: 1,
    type: 'cover',
    title: '5 ЗАПРОСОВ\nВ CHATGPT,\nЕСЛИ ИЩЕШЬ\nРАБОТУ',
    tagline: 'CHATGPT / КАРЬЕРА / ПРОМПТЫ',
  },
  {
    id: 2,
    type: 'intro',
    title: 'РЕЗЮМЕ, ВАКАНСИИ, СОБЕСЕДОВАНИЯ, ДЕНЬГИ',
    subtitle: 'КОГДА НУЖНО БЫСТРО СОБРАТЬ ГОЛОВУ',
    tagline: 'ЗАДАЧА \u2192 ЧТО СКАЗАТЬ GPT \u2192 ЧТО ПОЛУЧИШЬ',
  },
  {
    id: 3,
    type: 'prompt',
    number: 1,
    title: 'ПОНЯТЬ, НА КАКИЕ\nВАКАНСИИ ИДТИ',
    task: 'Не знаешь куда откликаться',
    prompt: 'Ты карьерный консультант.\nВот мой опыт: [вставь опыт, 5\u201310 строк].\nПодскажи 5 ролей, на которые мне реально стоит откликаться сейчас.\n\nДля каждой роли дай:\n1. название вакансии\n2. почему мне подходит\n3. какой мой опыт туда лучше всего ложится\n4. что может смущать работодателя\n\nПиши конкретно, без воды.',
    result: '\u2192 не смотришь вс\u0451 подряд',
  },
  {
    id: 4,
    type: 'prompt',
    number: 2,
    title: 'ПЕРЕПИСАТЬ РЕЗЮМЕ\nПОД ВАКАНСИЮ',
    task: 'Одно резюме на все вакансии',
    prompt: 'Ты HR и карьерный консультант.\nВот вакансия: [вставь текст вакансии].\nВот мо\u0451 резюме: [вставь текст резюме].\n\nПерепиши мо\u0451 резюме под эту вакансию.\nПравила:\n\u2014 не врать\n\u2014 не придумывать опыт\n\u2014 использовать формулировки ближе к вакансии\n\u2014 оставить сильные достижения\n\u2014 сделать текст понятным и плотным\n\nВ конце отдельно покажи:\n1. что ты усилил\n2. что лучше не писать',
    result: '\u2192 адаптированное резюме',
  },
  {
    id: 5,
    type: 'prompt',
    number: 3,
    title: 'ПОДГОТОВИТЬСЯ\nК СОБЕСЕДОВАНИЮ',
    task: 'Паника перед интервью',
    prompt: 'Ты HR, который проводит собеседование на роль [вставь роль].\nЗадай мне 10 самых вероятных вопросов для этой позиции.\n\nПосле каждого вопроса сразу дай:\n1. что хотят услышать\n2. как обычно отвечают слабо\n3. как отвечать сильнее\n\nПиши коротко и по делу.',
    result: '\u2192 меньше паники на собесе',
  },
  {
    id: 6,
    type: 'prompt',
    number: 4,
    title: 'ПОНЯТЬ, СКОЛЬКО\nПРОСИТЬ ДЕНЕГ',
    task: 'Мямлишь про зарплату',
    prompt: 'Ты карьерный консультант.\nЯ иду на роль [вставь роль].\nВот мой опыт: [вставь кратко].\nПомоги понять, какую зарплату просить и как это обосновать.\n\nВерни ответ в формате:\n1. нижняя граница\n2. нормальная цифра\n3. сильная цифра\n4. 5 аргументов, почему я стою этих денег\n5. пример фразы, как это сказать спокойно',
    result: '\u2192 не мямлишь про деньги',
  },
  {
    id: 7,
    type: 'prompt',
    number: 5,
    title: 'ОТВЕТИТЬ HR\nНОРМАЛЬНО',
    task: 'Не знаешь что написать',
    prompt: 'Ты карьерный консультант.\nСитуация: [мне написал HR / я хочу откликнуться / мне прислали вакансию].\nВот контекст: [вставь].\n\nНапиши короткий ответ HR.\nТон:\n\u2014 вежливо\n\u2014 уверенно\n\u2014 без подхалимажа\n\u2014 без сухости\n\u2014 без канцелярита\n\nДай 3 версии:\n1. нейтральную\n2. более т\u0451плую\n3. более деловую',
    result: '\u2192 нормальная коммуникация',
  },
  {
    id: 8,
    type: 'closing',
    title: 'ПРОБЛЕМА НЕ В ТОМ,\nЧТО ТЫ НЕ УМЕЕШЬ.',
    subtitle: 'ПРОБЛЕМА В ТОМ, ЧТО В ЭТОТ МОМЕНТ НУЖНО БЫСТРО СОБРАТЬ ГОЛОВУ.',
    tagline: '@IRA_AND_AI',
  },
]

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
}

function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= SLIDES.length) return
      setDirection(index > current ? 1 : -1)
      setCurrent(index)
    },
    [current],
  )

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        next()
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [next, prev])

  const slide = SLIDES[current]

  return (
    <div className="carousel-root">
      {/* Progress bar - Netflix style */}
      <div className="progress-bar">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`progress-segment ${i === current ? 'active' : ''} ${i < current ? 'passed' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="slide-counter">
        {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </div>

      {/* Navigation arrows */}
      {current > 0 && (
        <button type="button" className="nav-arrow nav-left" onClick={prev} aria-label="Previous">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
      {current < SLIDES.length - 1 && (
        <button type="button" className="nav-arrow nav-right" onClick={next} aria-label="Next">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}

      {/* Click zones */}
      <div className="click-zone click-left" onClick={prev} />
      <div className="click-zone click-right" onClick={next} />

      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={slide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="slide-wrap"
        >
          {/* ===== COVER ===== */}
          {slide.type === 'cover' && (
            <div className="slide slide-cover">
              <div className="cover-inner">
                <p className="slide-kicker">{slide.tagline}</p>
                <h1 className="cover-title">
                  {slide.title.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < slide.title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h1>
                <div className="cover-accent-line" />
                <p className="cover-swipe">SWIPE \u2192</p>
              </div>
            </div>
          )}

          {/* ===== INTRO ===== */}
          {slide.type === 'intro' && (
            <div className="slide slide-intro">
              <div className="intro-inner">
                <p className="slide-kicker">ФОРМАТ</p>
                <h2 className="intro-title">{slide.title}</h2>
                <div className="intro-divider" />
                <p className="intro-subtitle">{slide.subtitle}</p>
                <div className="intro-table-header">
                  <div className="table-cell">
                    <span className="cell-label">ЗАДАЧА</span>
                  </div>
                  <span className="table-arrow">\u2192</span>
                  <div className="table-cell">
                    <span className="cell-label">ЧТО СКАЗАТЬ GPT</span>
                  </div>
                  <span className="table-arrow">\u2192</span>
                  <div className="table-cell">
                    <span className="cell-label">ЧТО ПОЛУЧИШЬ</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===== PROMPT SLIDES ===== */}
          {slide.type === 'prompt' && (
            <div className="slide slide-prompt">
              <div className="prompt-inner">
                <div className="prompt-header">
                  <span className="prompt-number">
                    {String(slide.number).padStart(2, '0')}
                  </span>
                  <span className="prompt-task">{slide.task}</span>
                </div>
                <h2 className="prompt-title">
                  {slide.title.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < slide.title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h2>
                <div className="prompt-box">
                  <div className="prompt-box-header">
                    <span className="prompt-label">ПРОМПТ</span>
                    <span className="prompt-copy-hint">КОПИРУЙ И ВСТАВЛЯЙ</span>
                  </div>
                  <pre className="prompt-text">{slide.prompt}</pre>
                </div>
                <div className="prompt-result">
                  {slide.result}
                </div>
              </div>
            </div>
          )}

          {/* ===== CLOSING ===== */}
          {slide.type === 'closing' && (
            <div className="slide slide-closing">
              <div className="closing-inner">
                <h2 className="closing-title">
                  {slide.title.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < slide.title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h2>
                <p className="closing-subtitle">{slide.subtitle}</p>
                <div className="closing-divider" />
                <p className="closing-tag">{slide.tagline}</p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
