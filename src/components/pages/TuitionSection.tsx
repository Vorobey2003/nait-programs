import { useState } from 'react';
import { ArrowUpRight, Clock3, Hourglass, Users } from 'lucide-react';
import { contacts, faculties, facultyHref } from '../../data/programs';
import type { Faculty } from '../../data/programs';
import './TuitionSection.css';

type Billing = 'monthly' | 'annual';

function TuitionCard({ faculty, billing }: { faculty: Faculty; billing: Billing }) {
  const annualRate = faculty.monthlyRateWithAnnualPayment;
  const showAnnual = billing === 'annual' && annualRate !== null;
  const rate = showAnnual ? annualRate : faculty.priceMonthly;
  const [amount, unit] = rate.split('/');

  return (
    <li className={`tuition-card tuition-card--${faculty.id}`}>
      <div className="tuition-card-top">
        <span className="tuition-brand"><b>наит.</b> <span lang="en">{faculty.brandName}</span></span>
        <span className="tuition-age">{faculty.age}</span>
      </div>
      <h3>{faculty.title}</h3>
      <ul className="tuition-meta" aria-label="Формат обучения">
        <li><Hourglass aria-hidden="true" />{faculty.duration}</li>
        <li><Clock3 aria-hidden="true" />{faculty.intensity}</li>
        <li><Users aria-hidden="true" />{faculty.groupSize} в группе</li>
      </ul>

      <div className="tuition-offer">
        <p className="tuition-rate-label">{showAnnual ? 'При оплате за год' : 'При помесячной оплате'}</p>
        <div className="tuition-rate" key={rate}>
          <strong>{amount}</strong><span>/{unit}</span>
        </div>
        <p className="tuition-alternative">
          {annualRate
            ? showAnnual
              ? <>{faculty.priceMonthly} при помесячной оплате</>
              : <>{annualRate} при оплате за год</>
            : billing === 'annual' ? 'Годовой тариф не указан.' : null}
        </p>
      </div>
      <a
        className="tuition-link"
        href={facultyHref(faculty)}
        aria-label={`О факультете ${faculty.brandName}`}
      >
        О факультете и программах <ArrowUpRight aria-hidden="true" />
      </a>
    </li>
  );
}

export function TuitionSection() {
  const [billing, setBilling] = useState<Billing>('monthly');

  return (
    <section className="container page-section tuition-section" aria-labelledby="price-title">
      <div className="tuition-panel on-dark">
        <div className="tuition-heading">
          <div>
            <h2 className="page-subtitle" id="price-title">Стоимость обучения<span>.</span></h2>
            <p>Сравните условия трёх факультетов. Все суммы указаны за месяц.</p>
          </div>
          <div className="tuition-switch" data-billing={billing} role="group" aria-label="Период оплаты">
            <button type="button" aria-pressed={billing === 'monthly'} onClick={() => setBilling('monthly')}>Помесячно</button>
            <button type="button" aria-pressed={billing === 'annual'} onClick={() => setBilling('annual')}>За год</button>
          </div>
        </div>
        <p className="visually-hidden" role="status">
          {billing === 'annual'
            ? 'Показана сумма за месяц при оплате за год, где указан годовой тариф.'
            : 'Показана стоимость при помесячной оплате.'}
        </p>
        <ul className="tuition-grid">
          {faculties.map((faculty) => <TuitionCard key={faculty.id} faculty={faculty} billing={billing} />)}
        </ul>
        <div className="tuition-foot">
          <p>Есть скидки для многодетных семей и при оплате нескольких месяцев одним платежом. Точные условия и даты старта подскажет приёмная комиссия.</p>
          <a href={contacts.tuition}>Стоимость на сайте академии <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
