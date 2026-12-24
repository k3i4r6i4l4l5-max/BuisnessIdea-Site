<script setup lang="ts">
import onDark from "~/assets/brand/on-dark.png";
import onLight from "~/assets/brand/on-light.png";
</script>

<template>
  <div class="voice" aria-hidden="true">
    <svg viewBox="0 -45 560 670" fill="currentColor">
      <defs>
        <clipPath id="print-area">
          <rect x="108" y="130" width="344" height="294" />
        </clipPath>
      </defs>
      <g
        v-for="i in 3"
        :key="i"
        :class="'sheet layer-' + i"
        :transform="'rotate(' + [-15, -4, 9][i - 1] + ' 280 260)'"
      >
        <g class="sheet-print">
          <rect
            x="108"
            y="48"
            width="344"
            height="424"
            :fill="['var(--primary)', 'var(--bg)', 'var(--paper)'][i - 1]"
            :stroke="i === 2 ? 'var(--paper)' : 'none'"
          />
          <g :fill="i === 2 ? 'var(--paper)' : 'var(--bg)'">
            <image
              :href="i === 2 ? onDark : onLight"
              x="123"
              y="61"
              width="184"
              height="55"
            />
            <text x="435" y="83" font-size="15" text-anchor="end">
              0{{ i }} / 03
            </text>
            <path d="M108 129h344v2H108zM108 423h344v2H108z" />
            <g clip-path="url(#print-area)">
              <g v-if="i === 3">
                <rect
                  x="108"
                  y="130"
                  width="344"
                  height="294"
                  fill="var(--primary)"
                />
                <g class="rotor">
                  <path
                    v-for="n in 16"
                    :key="n"
                    d="M280 277 Q390 257 422 67 L460 99 Q392 279 280 277"
                    :transform="'rotate(' + 22.5 * n + ' 280 277)'"
                  />
                </g>
              </g>
              <path
                v-else
                v-for="n in 13"
                :key="n"
                :d="'M108 ' + (128 + n * 23) + 'h344v-5H108Z'"
              />
            </g>
            <text x="125" y="455" font-size="16" font-weight="550">
              Ad For Any Budget
            </text>
            <rect
              v-for="n in 32"
              :key="n"
              :x="321 + n * 3.5"
              y="437"
              :width="1 + ((n * n) % 7) * 0.4"
              height="22"
            />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

