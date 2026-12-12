<script setup lang="ts">
import { useLang } from '@/composables/useLang'
import { services, startingPrice, formatPrice, unitSuffix } from '@/data/services'
import { servicePath, servicesPath } from '@/i18n'
import RichText from '@/components/RichText.vue'

const { t, lang, lp } = useLang()

const fromPrice = (s: (typeof services)[number]) => {
  const offer = startingPrice(s)
  const suffix = unitSuffix(offer, lang.value)
  return `${formatPrice(offer.priceMin, lang.value)}${suffix}`
}
</script>

<template>
  <section id="services" class="section services">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ t.services.title }}</h2>
        <p class="section-subtitle">{{ t.services.subtitle }}</p>
      </div>

      <div class="services-grid">
        <article
          v-for="(service, i) in services"
          :key="service.id"
          class="service-card"
          :class="{ 'service-card--featured': i === 0 }"
        >
          <h3 class="service-title">
            <router-link :to="servicePath(service, lang)">{{ service.title[lang] }}</router-link>
          </h3>
          <p class="service-tagline">{{ service.tagline[lang] }}</p>
          <ul class="service-offers">
            <li v-for="offer in service.offers" :key="offer.name.fr">{{ offer.name[lang] }}</li>
          </ul>

          <div class="service-footer">
            <span class="service-price">{{ t.services.from }} {{ fromPrice(service) }}</span>
            <router-link :to="servicePath(service, lang)" class="service-cta">
              {{ t.services.viewService }}
            </router-link>
          </div>
        </article>
      </div>

      <p class="services-agency"><RichText :text="t.services.agencyNote" /></p>

      <div class="services-links">
        <router-link :to="servicesPath(lang)" class="services-all">{{ t.services.allServices }}</router-link>
        <a :href="lp('/#faq')" class="services-faq-link">
          {{ lang === 'fr' ? 'Des questions ? Voir la FAQ' : 'Questions? See the FAQ' }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-agency {
  margin-top: 1.75rem;
  max-width: 760px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 2px solid var(--text);
}

/* Columns separated by rules: a catalogue, not a stack of floating cards */
.service-card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.5rem 1.75rem;
  gap: 0.75rem;
  border-left: 1px solid var(--border);
  border-top: 1px solid var(--border);
}

/* Main offer: full-width first row */
.service-card--featured {
  grid-column: 1 / -1;
  border-left: none;
  border-top: none;
  padding-left: 0;
  padding-right: 0;
}

.service-card--featured .service-title {
  font-size: 1.5rem;
}

.service-card--featured .service-offers {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 2rem;
}

.service-card:nth-child(4n + 2) {
  border-left: none;
  padding-left: 0;
}

@media (max-width: 1000px) {
  .services-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .service-card:nth-child(4n + 2) {
    border-left: 1px solid var(--border);
    padding-left: 1.5rem;
  }
  .service-card:nth-child(even) {
    border-left: none;
    padding-left: 0;
  }
}

@media (max-width: 600px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
  .service-card,
  .service-card:nth-child(4n + 2) {
    border-left: none;
    padding-left: 0;
    padding-right: 0;
  }
  .service-card--featured .service-offers {
    grid-template-columns: 1fr;
  }
}

.service-title {
  font-size: 1.3rem;
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.service-title a {
  color: var(--text);
}

.service-title a:hover {
  color: var(--primary);
}

.service-tagline {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.service-offers {
  list-style: none;
  padding: 0.5rem 0 0;
  margin: 0;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.service-offers li {
  font-size: 0.9rem;
  color: var(--text);
  padding-left: 1rem;
  position: relative;
}

.service-offers li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 1px;
  background: var(--primary);
}

.service-footer {
  margin-top: auto;
  padding-top: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.service-price {
  font-size: 0.875rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.service-cta {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--primary);
  white-space: nowrap;
}

.service-cta:hover {
  color: var(--primary-hover);
}

.services-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.75rem 2rem;
  margin-top: 2.5rem;
}

.services-all {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--primary);
}

.services-faq-link {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.services-faq-link:hover,
.services-all:hover {
  color: var(--primary-hover);
}
</style>
