<template>
  <div class="h-[100vh] overflow-auto bg-img">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[20px] mx-auto pb-[20px] md:pb-0">
      <div class="px-[20px] py-[20px] rounded-[24px] card">
        <div class="pb-[24px] border border-b-solid border-[#202527a3]">
          <span>映射</span>
        </div>
        <div class="">
          <!-- <div class="flex pb-[15px]">
            <span>BTC 地址：</span>
          </div>
          <div class="bg-[#ECF1FF] rounded-[16px] h-[56px] px-[5px] flex items-center">
            <span class="text-xs text-[#000000]">
              {{ btcbaddress.btcAddress }}
              <el-icon @click="CopyClick">
                <CopyDocument />
              </el-icon>
            </span>
          </div> -->
          <div class="flex mt-[16px] text-[14px]">
            <span>发送</span>
          </div>
          <div class="bg-[#ECF1FF] rounded-[16px] h-[56px] px-[16px] flex items-center mt-4">
            <div class="flex items-center w-full">
              <img
                src="@/assets/imgs/b1.png"
                class="w-[32px] h-[32px]"
                alt=""
              />
              <el-select
                placeholder="请选择"
                class="w-full"
              >
                <el-option
                  label="BTC"
                  value="1"
                ></el-option>
                <el-option
                  label="USDT"
                  value="2"
                ></el-option>
              </el-select>
            </div>
          </div>
          <div class="flex justify-center my-6">
            <img
              src="@/assets/imgs/jh.png"
              class="w-[24px] h-[24px] cursor-pointer"
              alt=""
            />
          </div>
          <!-- <div class="flex pb-[15px] mt-10">
            <span>支持的BRC20和SRC20列表</span>
          </div>
          <div class="bg-[#ECF1FF] rounded-[16px] px-[16px] py-[16px]">
            <div
              class="flex items-center my-[10px] text-[#000000]"
              v-for="(itme, index) in supported"
              :key="index"
            >
              <img
                :src="itme.iconUrl"
                class="w-[32px] h-[32px]"
                alt=""
              />
              <span class="pl-[10px]">{{ itme.ticker.toUpperCase() }}</span>
            </div>
          </div> -->
          <div class="flex mt-[16px] text-[14px]">
            <span>发送</span>
          </div>
          <div class="bg-[#ECF1FF] rounded-[16px] h-[56px] px-[16px] flex items-center mt-4">
            <div class="flex items-center w-full">
              <img
                src="@/assets/imgs/b1.png"
                class="w-[32px] h-[32px]"
                alt=""
              />
              <el-select
                placeholder="请选择"
                class="w-full"
              >
                <el-option
                  label="BTC"
                  value="1"
                ></el-option>
                <el-option
                  label="USDT"
                  value="2"
                ></el-option>
              </el-select>
            </div>
          </div>
          <div class="flex mt-[16px] text-[14px]">
            <span>代币</span>
          </div>
          <div class="bg-[#ECF1FF] rounded-[16px] h-[56px] px-[16px] flex items-center mt-4">
            <div class="flex items-center w-full">
              <el-input placeholder="输入数量" />
              <div class="flex items-center">
                <img
                  src="@/assets/imgs/b1.png"
                  class="w-[32px] h-[32px]"
                  alt=""
                />
                <el-select
                  placeholder="请选择"
                  class="min-w-[90px]"
                >
                  <el-option
                    label="BTC"
                    value="1"
                  ></el-option>
                  <el-option
                    label="USDT"
                    value="2"
                  ></el-option>
                </el-select>
              </div>
            </div>
          </div>
          <div class="flex justify-between text-xs mt-[20px]">
            <span>数量</span>
            <span>100</span>
          </div>
          <div class="flex justify-between text-xs mt-[10px]">
            <span>手续费</span>
            <span>0.000001 BTC 10CITY</span>
          </div>
          <div class="flex justify-between text-xs mt-[10px]">
            <span>您将收到</span>
            <span>100 PEPE</span>
          </div>
        </div>
      </div>
      <div class="h-[56px] mt-[24px] text-center lh-[56px] rounded-[16px] btn-bg cursor-pointer">映射</div>
    </div>

    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import { CopyDocument } from '@element-plus/icons-vue'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import { fetchData, postData } from '@/utils/request' // 导入封装的 API 方法
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
const { toClipboard } = useClipboard()
const useAddressCounter = useAddressCounterStore()
const { isMobile } = useScreen()
const btcbaddress = ref({})
const supported = ref({})
const loadData = async () => {
  let res = await postData('/api/btc/address', { principalId: useAddressCounter.userPrincipal })
  //获取当前环境支持的BRC20和SRC20代币列表。
  let res2 = await fetchData('/api/tokens/supported', { principalId: useAddressCounter.userPrincipal })
  btcbaddress.value = res.data
  supported.value = res2.data
}
//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(btcbaddress.value.btcAddress)
    ElMessage.success('复制成功')
  } catch (e) {
    ElMessage.warning('浏览器存在兼容问题,请长按复制')
  }
}
onMounted(() => {
  loadData()
}) // 组件挂载时加载数据
</script>

<style scoped lang="scss">
:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
}

:deep(.el-select__wrapper) {
  width: 100%;
  border: none;
  background: transparent;
  box-shadow: none;
}
</style>
