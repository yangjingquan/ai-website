<template>
  <main class="site" id="site" tabindex="-1">
    <SiteNav />

    <section class="page-hero" aria-labelledby="privacy-title">
      <div class="wrap">
        <div class="page-hero__grid">
          <div>
            <div class="kicker">LEGAL & PRIVACY</div>
            <h1 id="privacy-title">隐私与服务规则说明</h1>
            <p class="page-hero__lead">
              说明纳启字节信息技术工作室对联系表单信息的收集、使用、保存期限，以及网站版权与服务约定口径。
            </p>
          </div>
          <aside class="summary-box">
            <div class="summary-box__label">LAST UPDATED</div>
            <div class="summary-box__title">2026.12.01</div>
            <dl class="summary-kv">
              <div class="summary-kv__row">
                <dt>网站主体</dt>
                <dd>{{ studioProfile.legalName }}</dd>
              </div>
              <div class="summary-kv__row">
                <dt>联系邮箱</dt>
                <dd>{{ studioProfile.email }}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <article class="legal-card">
          <h2>一、信息收集</h2>
          <p>网站提供需求联系表单。访客主动提交后，网站会收集称呼、联系方式、需求方向、来源说明、预算范围、期望上线时间、现有资料、问题描述和隐私同意记录。访客从案例页或快捷入口进入时，链接参数可能用于预填需求方向和来源说明，以访客最终提交的内容为准。系统同时会记录提交时间和 IP 地址用于防刷校验。</p>
          <p>上述信息仅用于回复咨询、了解业务需求、评估报价与开展后续沟通。</p>

          <h2>二、信息使用与保护</h2>
          <p>表单信息仅由工作室主理人本人查看，不会出售、出租或主动提供给任何无关第三方，也不会用于与项目需求沟通无关的营销推送。</p>

          <h2>三、第三方服务说明</h2>
          <p>当前网站未嵌入第三方广告追踪、统计或弹窗客服脚本，表单数据直接由本站服务器接收与保存。微信、电话与邮箱仅作为直接联系渠道。</p>

          <h2>四、数据保存与删除</h2>
          <p>表单数据自提交之日起在服务器保存一年，期满自动清理。如需提前查询、更正或删除已提交的信息，可通过邮箱 {{ studioProfile.email }} 联系处理。</p>

          <h2>五、版权与案例展示</h2>
          <p>网站文字、界面设计、代码及自研系统截图均归纳启字节信息技术工作室或合法授权方所有；公开展示的界面与业务数据均已做脱敏或演示数据化处理。</p>

          <h2>六、服务条款说明</h2>
          <p>具体合作中的功能范围、交付周期、付款比例、变更评估、验收标准、源代码交接、质保维护及第三方费用，均以双方最终签署的报价单或正式合同为准。</p>
        </article>
      </div>
    </section>

    <SiteFooter text="纳启字节信息技术工作室 · 隐私与服务说明" />
  </main>
</template>

<script setup>
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { studioProfile } from '../data/studio'
</script>
