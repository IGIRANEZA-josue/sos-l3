

<template>
    <div class="flex items-center justify-center bg-green-100 min-h-screen">
        <div class="bg-white p-4 rounded-lg shadow-md w-full max-w-md">
            <h2 class="text-xl font-bold text-green-800 mb-6 text-center">
               Register
            </h2>
            <form class=" flex flex-col gap-4">
                <input v-model="name" type="name" placeholder="Enter your name" required 
                class="border-gray-600 rounded px-4 py-2 focus:outline-one focus-border-green-600"><br>
                <select name="gender" id="gender" class="border-gray-300 rounded px-5 py-2 focus:outline-one focus-border-green-600">
                    <option value="gender">select gender</option>
                    <option value="male">male</option>
                    <option value="female">female</option>
                    <option value="others">others</option>
                </select>
                <input v-model="email" type="email" placeholder="please enter your email" required 
                    class="border-gray-600 rounded px-5 py-2 focus:outline-one focus-border-green-600"><br>    
                <input v-model="phone" type="tel" placeholder="please enter your phone number" required 
                    class="border-gray-600 rounded px-5 py-2 focus:outline-one focus-border-green-600"><br>    
                <input v-model="password" type="password" placeholder="please enter your password" required 
                    class="border-gray-600 rounded px-5 py-2 focus:outline-one focus-border-green-600"><br>    
                <input v-model="password" type="password" placeholder="please Confirm your password" required 
                    class="border-gray-600 rounded px-5 py-2 focus:outline-one focus-border-green-600"><br>    

                <button type="submit" class="bg-green-800 text-white py-2 px-2 rounded hover:bg-green-700 font-semibold ">Register</button>
            </form>
            <p class="text-center text-sm mt-4 text-gray-600">If you have an account.
                 <RouterLink to="/Login" class="text-green-700 font-semibold hover:underline ">Login</RouterLink></p>
        </div>
    </div>
</template>