<template>
  <header>
    <RouterLink to="/">◈ Rumbo</RouterLink><span>Tijuana, B.C.</span>
  </header>
  <RouterView v-slot="{ Component }">
    <component :is="Component" :key="$route.path" />
  </RouterView>
</template>
