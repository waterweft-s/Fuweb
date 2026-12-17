<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { submitSettings } from '../site-settings'

const UNLOCK_KEY = 'fu_postbox_unlocked'

const open = ref(false)
const unlocked = ref(false)
const pass = ref('')
const error = ref('')

onMounted(() => {
  unlocked.value = localStorage.getItem(UNLOCK_KEY) === '1'
})

function toggle() {
  open.value = !open.value
  error.value = ''
}

function unlock() {
  if (pass.value.trim() === submitSettings.passcode) {
    unlocked.value = true
    localStorage.setItem(UNLOCK_KEY, '1')
    pass.value = ''
    error.value = ''
  } else {
    error.value = '口令不对，请再试一次'
  }
}

function resetPasscode() {
  unlocked.value = false
  localStorage.removeItem(UNLOCK_KEY)
  error.value = ''
}
</script>

<template>
  <div class="fu-postbox">
    <button class="fu-fab" type="button" aria-label="家人投稿" @click="toggle">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
      <span>家人投稿</span>
    </button>

    <Teleport to="body">
      <div v-if="open" class="fu-mask" @click.self="open = false">
        <div class="fu-panel" role="dialog" aria-modal="true" aria-label="家人投稿">
          <button class="fu-close" type="button" aria-label="关闭" @click="open = false">
            ×
          </button>

          <template v-if="!unlocked">
            <h3 class="fu-title">家人投稿</h3>
            <p class="fu-desc">请输入家人口令，即可打开投稿表。</p>
            <form @submit.prevent="unlock">
              <input
                v-model="pass"
                type="password"
                placeholder="家人口令"
                autocomplete="off"
                aria-label="家人口令"
              />
              <button class="fu-btn" type="submit">进入</button>
            </form>
            <p v-if="error" class="fu-err">{{ error }}</p>
          </template>

          <template v-else>
            <h3 class="fu-title">符氏资料投稿</h3>
            <p class="fu-desc">
              在投稿表里填写要补充的内容，可以上传照片。提交后由管理员整理并发布到网站上。
            </p>
            <a
              v-if="submitSettings.formUrl"
              class="fu-btn"
              :href="submitSettings.formUrl"
              target="_blank"
              rel="noopener noreferrer"
              >打开投稿表</a
            >
            <p v-else class="fu-err">投稿表准备中，请稍后再试。</p>
            <p v-if="submitSettings.formUrl" class="fu-hint">
              会打开新页面，填完提交即可关闭。
            </p>
            <button class="fu-link" type="button" @click="resetPasscode">
              退出编辑口令
            </button>
          </template>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.fu-fab {
  position: fixed;
  right: 16px;
  bottom: 20px;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 15px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 999px;
  background: var(--vp-c-brand-3);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.fu-fab:hover {
  background: var(--vp-c-brand-2);
}

.fu-mask {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.45);
}

.fu-panel {
  position: relative;
  width: min(400px, 100%);
  padding: 28px 24px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.28);
}

.fu-close {
  position: absolute;
  top: 8px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.fu-close:hover {
  color: var(--vp-c-text-1);
}

.fu-title {
  margin: 0 0 10px;
  padding: 0;
  border: none;
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'SimSun', serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-1);
}

.fu-desc {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.fu-panel input {
  display: block;
  width: 100%;
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s ease;
}

.fu-panel input:focus {
  border-color: var(--vp-c-brand-1);
}

.fu-btn {
  display: block;
  width: 100%;
  padding: 10px 14px;
  border: none;
  border-radius: 8px;
  background: var(--vp-c-brand-3);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.fu-btn:hover {
  background: var(--vp-c-brand-2);
}

.fu-err {
  margin: 10px 0 0;
  font-size: 13px;
  color: #d64545;
}

.fu-hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.fu-link {
  display: block;
  margin: 14px auto 0;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--vp-c-text-3);
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
}

.fu-link:hover {
  color: var(--vp-c-text-1);
}
</style>
