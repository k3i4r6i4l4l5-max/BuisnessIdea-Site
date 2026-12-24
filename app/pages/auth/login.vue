<script setup lang="ts">
import { UserRound, BriefcaseBusiness, ArrowUpRight } from "lucide-vue-next";
const s = useAgency();
</script>
<template>
  <div class="login route-content">
    <div class="form-panel">
      <span class="kicker">Демонстрационный режим</span>
      <h1>Вход в AdFAB</h1>
      <p>
        Выберите роль. Профили и проекты хранятся только в этом браузере.
        Используйте вымышленные контакты.
      </p>
      <UFormField label="Профиль клиента"
        ><USelect
          v-model="s.db.current"
          :items="
            s.db.clients.map((c) => ({
              value: c.id,
              label: c.name + ' · ' + c.company,
            }))
          "
      /></UFormField>
      <div class="row">
        <UButton to="/cabinet"><UserRound />Клиент <ArrowUpRight /></UButton
        ><UButton variant="outline" to="/workspace"
          ><BriefcaseBusiness />Специалист</UButton
        >
      </div>
      <details>
        <summary>Создать локальный профиль</summary>
        <CabinetProfile create />
      </details>
    </div>
    <MarketingVoice />
  </div>
</template>
