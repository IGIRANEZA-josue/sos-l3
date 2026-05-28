<template>
    <footer class="bg-green-800 text-white px-8 py-10 mt-10 flex justify-between ">
        <div class="flex flex-wrap justify-between gap-8">
            <!--this is about of footer-->
            <div>
                <h3 class="text-yellow-300 font-bold text-lg mb-3">TEMBERURWANDA</h3>
                <p class="text-sm text-green-200">Discover the beauty of the land of a thousand hills</p>
            </div>
        </div>
        <!--Quick links-->
        <div >
            <h3 class="text-yellow-300 font-bold text-lg mb-3">Quick Links</h3>
            <ul class="space-y-2 text-sm">
                <li><RouterLink to="/" class="text-green-200 hover:text-yellow-300">Home</RouterLink></li>
                <li><RouterLink to="/about" class="text-green-200 hover:text-yellow-300">About</RouterLink></li>
                <li><RouterLink to="/contact" class="text-green-200 hover:text-yellow-300">Contact</RouterLink></li>
                <li><RouterLink to="/Services" class="text-green-200 hover:text-yellow-300">Services</RouterLink></li>
            </ul>
        </div>
    </footer>
</template>
