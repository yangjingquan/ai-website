import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ServicesView from '../views/ServicesView.vue'
import CasesView from '../views/CasesView.vue'
import CaseDetailView from '../views/CaseDetailView.vue'
import ProcessView from '../views/ProcessView.vue'
import PricingView from '../views/PricingView.vue'
import ContactView from '../views/ContactView.vue'
import PrivacyView from '../views/PrivacyView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { getCaseBySlug } from '../data/cases'

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: '纳启字节工作室 - 商业系统定制开发与老系统改造',
      description: '11 年一线全栈工程师主理。专注中小企业小程序交易、通用制造业 ERP、企业 AI 知识库定制开发，以及 Java/PHP 老系统维护升级。'
    }
  },
  {
    path: '/cases',
    name: 'cases',
    component: CasesView,
    meta: {
      title: '项目案例 - 纳启字节工作室',
      description: '查看企业 AI 知识库、多商户商城小程序、通用制造业 ERP 与校园外卖四端配送系统的真实交付与在线体验。'
    }
  },
  {
    path: '/cases/:slug',
    name: 'case-detail',
    component: CaseDetailView,
    beforeEnter: (to) => (getCaseBySlug(to.params.slug) ? true : { name: 'not-found' }),
    meta: {
      title: '案例详情 - 纳启字节工作室',
      description: '了解真实项目的业务痛点、系统架构、界面拆解与工程交付细节。'
    }
  },
  {
    path: '/services',
    name: 'services',
    component: ServicesView,
    meta: {
      title: '服务范围 - 纳启字节工作室',
      description: '从 0 到 1 商业系统定制开发，或 Java/PHP 老系统维护升级与 AI 自动化，明确服务范围与合作边界。'
    }
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: PricingView,
    meta: {
      title: '报价方式 - 纳启字节工作室',
      description: '透明的报价方式、需求梳理包起步价、3/4/3 分阶段验收付款节点以及包含与不含边界说明。'
    }
  },
  {
    path: '/process',
    name: 'process',
    component: ProcessView,
    meta: {
      title: '合作流程 - 纳启字节工作室',
      description: '从需求评估、原型数据结构确认、分阶段开发演示到部署交接与维护的透明合作流程。'
    }
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
    meta: {
      title: '关于工作室 - 纳启字节工作室',
      description: '了解主理人杨井泉 11 年一线全栈研发履历、金融级高并发与资金安全实战经验，以及工作室交付原则。'
    }
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: {
      title: '联系与需求评估 - 纳启字节工作室',
      description: '直接通过微信、电话、邮箱或简短表单与主程沟通业务痛点与项目范围。'
    }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: PrivacyView,
    meta: {
      title: '隐私与服务说明 - 纳启字节工作室',
      description: '网站表单数据使用、版权与合作条款说明。'
    }
  },
  {
    path: '/404',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: '页面不存在 - 纳启字节工作室',
      description: '你访问的页面不存在，请返回首页或查看项目案例与服务范围。'
    }
  },
  // Legacy routes consolidated into canonical pages without breaking old links
  { path: '/product-solution', redirect: '/services' },
  { path: '/system-capability', redirect: '/services' },
  { path: '/development-capability', redirect: '/about' },
  { path: '/delivery-process', redirect: '/process' },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found-catchall',
    component: NotFoundView,
    meta: {
      title: '页面不存在 - 纳启字节工作室',
      description: '你访问的页面不存在，请返回首页或查看项目案例与服务范围。'
    }
  }
]

export function createSiteRouter(ssr = false) {
  const router = createRouter({
    history: ssr ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, behavior: 'smooth', top: 24 }
      return { top: 0 }
    }
  })

  if (!ssr) {
    router.afterEach((to) => {
      const { title, description, canonical, image, imageAlt } = getPageMetadata(to)
      document.title = title
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
      document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical)
      document.querySelector('meta[property="og:image"]')?.setAttribute('content', image)
      document.querySelector('meta[property="og:image:alt"]')?.setAttribute('content', imageAlt)
      document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
      document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)
      document.querySelector('meta[name="twitter:image"]')?.setAttribute('content', image)
      document.querySelector('meta[name="twitter:image:alt"]')?.setAttribute('content', imageAlt)
    })
  }

  return router
}

export function getPageMetadata(to) {
  const project = to.name === 'case-detail' ? getCaseBySlug(to.params.slug) : null
  const title = project ? `${project.name} - 纳启字节工作室` : to.meta?.title || '纳启字节工作室'
  const description = project ? project.summary : to.meta?.description || ''
  const canonicalPath = to.name === 'not-found' || to.name === 'not-found-catchall' ? '/404' : to.path
  const canonical = `https://www.nexbyte.top${canonicalPath}`
  const image = `https://www.nexbyte.top${project?.shareImage || '/og/home.png'}`
  const imageAlt = project?.shareImageAlt || '纳启字节工作室：企业 AI 知识库、多商户商城与通用制造业 ERP'
  return { title, description, canonical, image, imageAlt }
}
