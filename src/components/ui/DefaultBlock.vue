<template>
    <div class="bg-[#565f89] p-4 rounded-xl">
        <div class="p-2 bg-[#c0caf5] text-xl rounded-xl text-[#484c5d] font-bold font-mono md:text-2xl w-fit">
            <h2>
                <slot name="header">

                </slot>
            </h2>
        </div>
        <slot name="main">

        </slot>
    </div>
</template>