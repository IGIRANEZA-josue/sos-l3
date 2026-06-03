<script setup>
import { useRouter } from 'vue-router';
import { ref } from 'vue';


const router=useRouter()
const email=ref('')
const password=ref('')

function handleLogin(){
    router.push('/Dashboard')
}
</script>
<template>
    <div class="flex items-center justify-center bg-green-100 min-h-screen">
        <div class="bg-white p-4 rounded-lg shadow-md w-full max-w-md">
            <h2 class="text-xl font-bold text-green-800 mb-6 text-center">
                Login
            </h2>
            <form @submit.prevent="handleLogin" class=" flex flex-col gap-4">
                <input v-model="email" type="email" placeholder="please enter your email" required 
                class="border-gray-600 rounded px-4 py-2 focus:outline-one focus-border-green-600"><br>
                   <input v-model="password" type="password" placeholder="please enter your password" required 
                class="border-gray-600 rounded px-5 py-2 focus:outline-one focus-border-green-600"><br>
                <button type="submit" class="bg-green-800 text-white py-2 px-2 rounded hover:bg-green-700 font-semibold ">Sign In</button>
            </form>
            <p class="text-center text-sm mt-4 text-gray-600">Don't have an account? please create it here.
                 <RouterLink to="/Register" class="text-green-700 font-semibold hover:underline ">Register</RouterLink></p>
           
        </div>
    </div>
</template>
