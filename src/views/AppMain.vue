<script setup lang="ts">
import DefaultBlock from '@/components/ui/DefaultBlock.vue';
import DefaultNekofetchBlock from '@/components/ui/DefaultNekofetchBlock.vue';
import DefaultStackBlock from '@/components/ui/DefaultStackBlock.vue';
</script>

<template>
    <main class="bg-[#414868] border-4 border-[#565f89] p-4 w-fit rounded-2xl flex flex-col gap-4 md:gap-10 mx-auto my-20">
        <DefaultBlock>
            <template #header>
                // Main info
            </template>

            <template #main>
                <div class="flex mt-4">
                    <img class="w-80 h-80 hidden md:block" src="/public/images/ya.png" alt="">
                    <div class="mt-4 ml-4 text-[#c0caf5]">
                        <p class="w-fit font-mono font-medium text-xl">
                            <span class="text-[#9ece6a]">Nekoryn</span>@<span class="text-[#9ece6a]">developer</span>
                        </p>
                        <p class="text-xl font-bold">----------------------------</p>
                        
                        <DefaultNekofetchBlock>
                            <template #sectName>Name:</template>
                            <template #mainContent>Alexey</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>Surname:</template>
                            <template #mainContent>Slovetskikh</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>Role:</template>
                            <template #mainContent>student-fullstackDev</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>Email:</template>
                            <template #mainContent>alexslcraft@gmail.com</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>TG:</template>
                            <template #mainContent>@NE_KTA_RYN_KIUwU</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>GitHub:</template>
                            <template #mainContent>
                                <a class="text-[#7aa2f7] underline underline-offset-4 hover:text-[#7dcfff] transition-colors duration-200"
                                    href="https://github.com/nekoryn" target="_blank">nekoryn</a>
                            </template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>College:</template>
                            <template #mainContent>Moscow Polytech University</template>
                        </DefaultNekofetchBlock>
    
                        <DefaultNekofetchBlock>
                            <template #sectName>AVG Marks:</template>
                            <template #mainContent>4.13</template>
                        </DefaultNekofetchBlock>
                    </div>
                </div>
            </template>
        </DefaultBlock>

        <DefaultBlock>
            <template #header>
                // Technical Stack
            </template>
            <template #main>
                <div class="mt-4 flex gap-2 max-w-90 flex-wrap md:max-w-3xl lg:max-w-5xl">
                    <DefaultStackBlock class="bg-[#bb9af7] text-[#584778]">Vue 3</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#bb9af7] text-[#584778]">Vue Router</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#bb9af7] text-[#584778]">Pinia</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#bb9af7] text-[#584778]">Vite</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#7aa2f7] text-[#2e3e5f]">TypeScript</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#7aa2f7] text-[#2e3e5f]">JavaScript (ES6+)</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#9ece6a] text-[#354524]">Tailwind CSS</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#9ece6a] text-[#354524]">HTML5 / CSS3</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#2ac3de] text-[#0f4853]">Node.js</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#2ac3de] text-[#0f4853]">Express.js</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#2ac3de] text-[#0f4853]">Layered Architecture</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#e0af68] text-[#564327]">REST API</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#e0af68] text-[#564327]">JWT Authentication</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#ff9e64] text-[#51301d]">PostgreSQL</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#ff9e64] text-[#51301d]">MySQL</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#ff9e64] text-[#51301d]">SQL</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#f7768e] text-[#4f242c]">Linux (Arch & Ubuntu)</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#f7768e] text-[#4f242c]">Git / GitHub</DefaultStackBlock>

                    <DefaultStackBlock class="bg-[#7dcfff] text-[#243945]">Nginx</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#7dcfff] text-[#243945]">PM2</DefaultStackBlock>
                    <DefaultStackBlock class="bg-[#7dcfff] text-[#243945]">SSH</DefaultStackBlock>
                </div>
            </template>
        </DefaultBlock>
        <DefaultBlock>
            <template #header>
                // Pet Projects
            </template>
            <template #main>
                <div class="flex flex-col gap-2 mt-4 max-w-90 md:max-w-3xl lg:max-w-5xl">

                    <div class="border-4 rounded-2xl border-[#a9b1d6] p-4">
                        <div class="bg-[#9ece6a] text-[#354524] border-4 font-semibold w-fit p-4 rounded-xl text-[18px] md:text-[20px]">
                            <h3 class="font-mono">/// Leanly</h3>
                        </div>
                        <div class="mt-4 flex flex-col gap-4">
                            <div class="bg-[#e0af68] text-[#564327] border-4 font-medium rounded-xl p-2 flex flex-col gap-2">
                                <h4 class="font-semibold"># Description</h4>
                                <p>Мой первый серьезный full-stack проект. Это адаптивное фитнес-приложение для удобного поддержания формы, контроля калорийности и трекинга веса. Написано с нуля: от кастомных схем базы данных до фронтенда на Vue 3. Под капотом — чистая слоёная архитектура (Controller-Service-Repository), жесткая типизация на TypeScript и авторизация через JWT.</p>
                            </div>
                            <div class="bg-[#ff9e64] text-[#51301d] border-4 font-medium rounded-xl p-2 flex flex-col gap-2 w-fit">
                                <h4 class="font-semibold"># Usefull links</h4>
                                <div class="flex gap-2 justify-between">
                                    <p>Frontend repo:</p> 

                                    <a class="text-[#211108] font-extrabold underline underline-offset-4 hover:text-[#9a3346] transition-colors duration-200"
                                    href="https://github.com/nekoryn/leanly-FitApp" target="_blank">клик!</a>
                                </div>
                                <div class="flex gap-2 justify-between">
                                    <p>Backend repo:</p> 

                                    <a class="text-[#211108] font-extrabold underline underline-offset-4 hover:text-[#9a3346] transition-colors duration-200"
                                    href="https://github.com/nekoryn/LeanlyBack" target="_blank">клик!</a>
                                </div>
                                <div class="flex gap-2 justify-between">
                                    <p>Live demo:</p> 

                                    <a class="text-[#211108] font-extrabold underline underline-offset-4 hover:text-[#9a3346] transition-colors duration-200"
                                    href="https://leanly-mu.vercel.app/" target="_blank">клик!</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DefaultBlock>
    </main>
</template>