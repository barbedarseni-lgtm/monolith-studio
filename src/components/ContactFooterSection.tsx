import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { formatRub, NAV_LINKS } from '../data/monolithData'
import type { CalculatorSelection } from './CalculatorSection'

export interface PrefillContext {
  id: number
  area?: number
  note?: string
  quote?: CalculatorSelection
}

interface ContactFooterSectionProps {
  prefill: PrefillContext | null
  area: string
  onAreaChange: (value: string) => void
  onClearPrefill: () => void
  submitted: boolean
  onSubmittedChange: (value: boolean) => void
}

interface FormErrors {
  name?: string
  contact?: string
  area?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ContactFooterSection({
  prefill,
  area,
  onAreaChange,
  onClearPrefill,
  submitted,
  onSubmittedChange,
}: ContactFooterSectionProps) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string
    contact: string
    area: string
  } | null>(null)

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (name.trim().length < 2) {
      nextErrors.name = 'Укажите ваше имя (минимум 2 символа).'
    }
    if (contact.trim().length < 4) {
      nextErrors.contact = 'Введите номер телефона или ник в Telegram для связи.'
    }
    const parsedArea = Number(area.replace(',', '.'))
    if (!area.trim() || Number.isNaN(parsedArea) || parsedArea < 20 || parsedArea > 5000) {
      nextErrors.area = 'Укажите ориентировочную площадь от 20 до 5 000 м².'
    }
    return nextErrors
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSubmittedSnapshot({
      name: name.trim(),
      contact: contact.trim(),
      area: area.trim(),
    })
    onSubmittedChange(true)
  }

  const handleReset = () => {
    onSubmittedChange(false)
    setName('')
    setContact('')
    onAreaChange('')
    setErrors({})
    onClearPrefill()
  }

  return (
    <div className="border-t border-[var(--color-border)] bg-[var(--color-canvas)]">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.72, ease: EASE }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <h2 id="contact-heading" className="type-section text-[var(--color-ink)]">
                  Обсудим ваш проект
                </h2>
                <p className="type-body mt-5 max-w-[44ch] text-[var(--color-muted)]">
                  Оставьте контакты и ориентировочную площадь объекта. Ведущий архитектор свяжется с вами в течение рабочего дня, чтобы назначить встречу в студии или онлайн.
                </p>
              </div>

              <div className="mt-12 space-y-4 border-t border-[var(--color-border)] pt-7">
                <div>
                  <p className="type-sm text-[var(--color-muted)]">Студия в Москве</p>
                  <p className="type-body mt-0.5 text-[var(--color-ink)]">
                    Пречистенская набережная, 17
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-2 pt-1">
                  <a
                    href="tel:+74958421940"
                    className="type-sm tabular-nums text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] transition-opacity duration-200 hover:opacity-65"
                  >
                    +7 (495) 842-19-40
                  </a>
                  <a
                    href="mailto:studio@monolith-arch.ru"
                    className="type-sm text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] transition-opacity duration-200 hover:opacity-65"
                  >
                    studio@monolith-arch.ru
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
              className="lg:col-span-6 lg:col-start-7"
            >
              <AnimatePresence mode="wait">
                {submitted && submittedSnapshot ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    role="status"
                    aria-live="polite"
                    className="border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-10"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-success)] text-[var(--color-on-dark)]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="type-section mt-6 text-[var(--color-ink)]">
                      Заявка принята
                    </h3>
                    <p className="type-body mt-4 max-w-[46ch] text-[var(--color-muted-surface)]">
                      Спасибо, {submittedSnapshot.name}. Мы получили запрос на объект площадью {submittedSnapshot.area} м² и свяжемся с вами по контакту {submittedSnapshot.contact} в течение рабочего дня.
                    </p>
                    {prefill?.quote && (
                      <p className="type-sm mt-4 border-t border-[var(--color-border)] pt-4 tabular-nums text-[var(--color-ink)]">
                        Прикрепленный расчет: {prefill.quote.objectTypeLabel} · {prefill.quote.packageLabel} · {formatRub(prefill.quote.estimatedCost)}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="type-sm mt-8 inline-flex min-h-[44px] cursor-pointer items-center font-medium text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] transition-opacity duration-200 hover:opacity-65"
                    >
                      Отправить еще один запрос
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-7"
                  >
                    {prefill && (prefill.quote || prefill.note) && (
                      <div className="flex items-start justify-between gap-4 border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5">
                        <div className="type-sm text-[var(--color-ink)] tabular-nums">
                          {prefill.quote
                            ? `Расчет из калькулятора: ${prefill.quote.objectTypeLabel}, ${prefill.quote.packageLabel}, ${prefill.quote.area} м², ориентировочно ${formatRub(prefill.quote.estimatedCost)} (${prefill.quote.durationLabel})`
                            : prefill.note}
                        </div>
                        <button
                          type="button"
                          onClick={onClearPrefill}
                          aria-label="Убрать прикрепленный расчет"
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[var(--color-muted-surface)] transition-colors duration-150 hover:text-[var(--color-ink)]"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="lead-name"
                        className="type-sm block font-medium text-[var(--color-ink)]"
                      >
                        Имя
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Например, Александр"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value)
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'lead-name-error' : undefined}
                        className="type-body mt-2 block min-h-[48px] w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 text-[var(--color-ink)] placeholder:text-[var(--color-muted)] transition-colors duration-200 focus:border-[var(--color-ink)] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="lead-name-error"
                          role="alert"
                          className="type-sm mt-2 text-[var(--color-error)]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-contact"
                        className="type-sm block font-medium text-[var(--color-ink)]"
                      >
                        Телефон или Telegram
                      </label>
                      <input
                        id="lead-contact"
                        name="contact"
                        type="text"
                        autoComplete="tel"
                        required
                        placeholder="+7 (999) 000-00-00 или @username"
                        value={contact}
                        onChange={(event) => {
                          setContact(event.target.value)
                          if (errors.contact)
                            setErrors((prev) => ({ ...prev, contact: undefined }))
                        }}
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? 'lead-contact-error' : undefined}
                        className="type-body mt-2 block min-h-[48px] w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 text-[var(--color-ink)] placeholder:text-[var(--color-muted)] transition-colors duration-200 focus:border-[var(--color-ink)] focus:outline-none"
                      />
                      {errors.contact && (
                        <p
                          id="lead-contact-error"
                          role="alert"
                          className="type-sm mt-2 text-[var(--color-error)]"
                        >
                          {errors.contact}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-area"
                        className="type-sm block font-medium text-[var(--color-ink)]"
                      >
                        Площадь объекта, м²
                      </label>
                      <input
                        id="lead-area"
                        name="area"
                        type="number"
                        inputMode="numeric"
                        min={20}
                        max={5000}
                        required
                        placeholder="160"
                        value={area}
                        onChange={(event) => {
                          onAreaChange(event.target.value)
                          if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }))
                        }}
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? 'lead-area-error' : undefined}
                        className="type-body mt-2 block min-h-[48px] w-full border-b border-[var(--color-border-strong)] bg-transparent py-2.5 tabular-nums text-[var(--color-ink)] placeholder:text-[var(--color-muted)] transition-colors duration-200 focus:border-[var(--color-ink)] focus:outline-none"
                      />
                      {errors.area && (
                        <p
                          id="lead-area-error"
                          role="alert"
                          className="type-sm mt-2 text-[var(--color-error)]"
                        >
                          {errors.area}
                        </p>
                      )}
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        className="type-sm inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--color-ink)] px-7 font-medium text-[var(--color-on-dark)] transition-colors duration-200 hover:bg-[var(--color-ink-hover)] sm:w-auto"
                      >
                        <span>Отправить заявку</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <p className="type-sm mt-4 text-[var(--color-muted)]">
                        Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи по проекту.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Minimalist Architectural Footer */}
      <footer className="border-t border-[var(--color-border)] py-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
            <a
              href="#top"
              className="font-display text-[1.35rem] font-medium tracking-[0.18em] text-[var(--color-ink)]"
            >
              MONOLITH
            </a>
            <p className="type-sm text-[var(--color-muted)]">
              © 2026 Архитектура и дизайн интерьеров
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="type-sm text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-ink)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#top"
              aria-label="Вернуться в начало страницы"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-surface)]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
