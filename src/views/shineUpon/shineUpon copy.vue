<template>
  <div class="h-[100vh] overflow-auto bg-img">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[40px] mx-auto pb-[20px] md:pb-0">
      <div class="px-[16px] py-[20px] rounded-[24px] card">
        <div class="pb-[15px] border border-b-solid border-[#28396B]">
          <span>映射</span>
        </div>
        <div class="px-[20px] py-[20px]">
          <div class="flex">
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
          <div class="flex">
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
          <div class="flex mt-4">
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
          <div class="flex justify-between text-sm mt-[20px]">
            <span>数量</span>
            <span>100</span>
          </div>
          <div class="flex justify-between text-sm mt-[10px]">
            <span>手续费</span>
            <span>0.000001 BTC 10CITY</span>
          </div>
          <div class="flex justify-between text-sm mt-[10px]">
            <span>您将收到</span>
            <span>100 PEPE</span>
          </div>
        </div>
      </div>
      <div class="h-[56px] mt-[24px] text-center lh-[56px] rounded-[16px] btn-bg cursor-pointer">立即加入</div>
    </div>

    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import { fetchData, postData } from '@/utils/request' // 导入封装的 API 方法
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
const { isMobile } = useScreen()

const loadData = async () => {
  let res = await postData('/api/btc/address', { principalId: useAddressCounter.userPrincipal })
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
