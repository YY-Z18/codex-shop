<script setup>
import { computed, ref } from 'vue'

const categories = [
  { label: '全部', value: 'all' },
  { label: '鲜茶', value: 'tea' },
  { label: '奶茶', value: 'milk' },
  { label: '果茶', value: 'fruit' },
  { label: '小食', value: 'snack' }
]

const drinks = [
  { name: '龙井青提', description: '鲜龙井 · 阳光青提 · 茉莉香', price: 19, type: 'tea fruit', color: 'green', badge: 'NEW', icon: '🍵' },
  { name: '岛屿厚乳茶', description: '锡兰红茶 · 厚乳 · 黑糖珍珠', price: 22, type: 'milk', color: 'beige', icon: '🧋' },
  { name: '莓莓云朵', description: '云南草莓 · 轻乳 · 云朵奶盖', price: 18, type: 'fruit', color: 'pink', badge: '季节限定', icon: '🍓' }
]

const selectedCategory = ref('all')
const bagCount = ref(0)
const mobileMenuOpen = ref(false)
const addedDrink = ref(null)

const filteredDrinks = computed(() => selectedCategory.value === 'all'
  ? drinks
  : drinks.filter((drink) => drink.type.includes(selectedCategory.value)))

function addToBag(drink) {
  bagCount.value += 1
  addedDrink.value = drink.name
  window.setTimeout(() => {
    if (addedDrink.value === drink.name) addedDrink.value = null
  }, 900)
}

function selectCategory(category) {
  selectedCategory.value = category
}

function closeMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <div>
    <div class="announcement">春日限定 · 龙井青提系列清新上市 <span>去尝鲜 →</span></div>
    <header class="site-header">
      <a class="brand" href="#top" @click="closeMenu"><span class="brand-mark">屿</span><span>茶屿<small>TEA ISLAND</small></span></a>
      <nav :class="{ 'is-open': mobileMenuOpen }"><a href="#menu" @click="closeMenu">今日菜单</a><a href="#story" @click="closeMenu">关于茶屿</a><a href="#stores" @click="closeMenu">门店地图</a></nav>
      <div class="header-actions"><button class="location" aria-label="选择城市">⌖ 杭州 · 西湖区</button><button class="bag" aria-label="购物袋">♧<b>{{ bagCount }}</b></button><button class="menu-toggle" aria-label="打开菜单" :aria-expanded="mobileMenuOpen" @click="mobileMenuOpen = !mobileMenuOpen">☰</button></div>
    </header>

    <main id="top">
      <section class="hero"><div class="hero-copy"><p class="eyebrow">A LITTLE ISLAND IN YOUR DAY</p><h1>把春天<br><em>装进杯子里</em></h1><p class="intro">精选当季茶叶与新鲜果实，调一杯刚刚好的清爽。今天，也为自己留一小段松弛时光。</p><div class="hero-buttons"><a class="primary-btn" href="#menu">看看今日菜单 <span>→</span></a><a class="text-btn" href="#story">认识茶屿 <span>→</span></a></div></div><div class="hero-art" aria-label="春日限定龙井青提奶茶插画"><div class="sun"></div><div class="leaf leaf-a"></div><div class="leaf leaf-b"></div><div class="leaf leaf-c"></div><div class="cup-shadow"></div><div class="cup"><div class="straw"></div><div class="drink"></div><div class="ice i1"></div><div class="ice i2"></div><div class="ice i3"></div><div class="cup-label">茶屿<small>GREEN GRAPE<br>OOLONG</small></div></div><div class="grape grape-a">●</div><div class="grape grape-b">●</div><div class="grape grape-c">●</div><div class="sparkle">✦</div><div class="art-note">SPRING<br><strong>限定</strong></div></div></section>
      <section class="ticker"><span>今日好茶</span><i>✦</i><span>现摇现萃</span><i>✦</i><span>少糖也好喝</span><i>✦</i><span>给生活加点甜</span><i>✦</i><span>今日好茶</span></section>
      <section class="section menu-section" id="menu"><div class="section-heading"><div><p class="eyebrow">FRESH FROM THE ISLAND</p><h2>今天喝点<span>什么？</span></h2></div><a class="all-link" href="#menu">查看全部菜单 <b>→</b></a></div><div class="category-row"><button v-for="category in categories" :key="category.value" :class="{ active: selectedCategory === category.value }" @click="selectCategory(category.value)">{{ category.label }}</button></div><div class="cards"><article v-for="drink in filteredDrinks" :key="drink.name" class="drink-card"><div class="card-visual" :class="drink.color"><span v-if="drink.badge">{{ drink.badge }}</span><div class="mini-cup">{{ drink.icon }}</div></div><div class="card-info"><h3>{{ drink.name }}</h3><p>{{ drink.description }}</p><strong>¥ {{ drink.price }}<span>起</span></strong><button class="add" :aria-label="`添加${drink.name}`" @click="addToBag(drink)">{{ addedDrink === drink.name ? '✓' : '+' }}</button></div></article></div></section>
      <section class="story" id="story"><div class="story-image"><div class="arch"><div class="arch-inner">一杯茶<br><span>一段好时光</span></div></div></div><div class="story-copy"><p class="eyebrow">ABOUT TEA ISLAND</p><h2>把茶园的风<br>装进小小一杯。</h2><p>西湖边的茶芽刚刚睡醒，就被我们摘来做成一杯清清爽爽的好茶。再放进几颗圆滚滚的鲜果，咔嚓咔嚓摇一摇，茶香和果香就手牵手跑出来啦。希望你路过茶屿时，能带走一杯甜甜的好心情。</p><a class="text-btn" href="#story">来认识茶屿 <span>→</span></a></div></section>
      <section class="visit" id="stores"><div><p class="eyebrow">COME SAY HELLO</p><h2>来岛上坐坐。</h2><p>杭州 · 湖滨银泰店　·　每日 10:00—22:00</p></div><a class="primary-btn light" href="#stores">找到最近的门店 <span>→</span></a></section>
    </main>
    <footer><div class="brand"><span class="brand-mark">屿</span><span>茶屿<small>TEA ISLAND</small></span></div><p>© 2024 TEA ISLAND. Made with a little sweetness.</p><div><a href="#">小红书</a><a href="#">微信</a><a href="#">微博</a></div></footer>
  </div>
</template>
