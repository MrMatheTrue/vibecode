const TEMPLATES = [
    {
        id: 'restaurant',
        name: 'Restaurant Website',
        thumbnail: 'fa-utensils',
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <!-- Bootstrap CSS -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css">
    <title>Restaurant Website</title>
    <style>
      @import url('https://fonts.googleapis.com/css?family=Big+Shoulders+Text:100,300,400,500,600,700,800,900&display=swap');
      /* font-family: 'Big Shoulders Text', cursive; */
      .nav-flex-row {
          display: flex;
          flex-direction: row;
          justify-content: center;
          position: absolute;
          z-index: 100;
          left: 0;
          width: 100%;
          padding: 0;
      }
      .nav-flex-row li {
          text-decoration: none;
          list-style-type: none;
          padding: 20px 15px;
      }
      .nav-flex-row li a {
          font-family: 'Big Shoulders Text', cursive;
          color: #ffffff;
          font-size: 1.5em;
          text-transform: uppercase;
          font-weight: 300;
      }
      .section-intro {
          height: 820px;
          background-image: url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80');
          background-size: cover;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
      }
      .section-intro h1 {
          text-align: center;
          color: #ffffff;
          font-size: 4em;
          font-weight: 700;
      }
      .section-intro header {
          display: flex;
          flex: 4;
          flex-direction: row;
          justify-content: center;
          align-items: center;
      }
      .link-to-book-wrapper {
          flex: 1;
      }
      .about-section {
          display: flex;
          align-items: center;
          background-color: #f3f3f3c0;
          padding: 50px 30px;
      }
      .link-to-book {
          color: #ffffff;
          display: block;
          border: 2px solid #ffffff;
          padding: 5px 10px;
      }
      a.link-to-book:hover {
          background-color: #ffffff;
          color: #95999e;
          text-decoration: none;
      }
      .about-section p,
      .about-section h3 {
          text-align: center;
          width: 60%;
          margin: auto;
          font-family: 'Big Shoulders Text', cursive;
          font-size: 1.8em;
          text-transform: uppercase;
      }
      .carousel-inner {
          height: 700px;
      }
      .carousel-item img {
          object-fit: cover;
          height: 700px;
      }
      .row-flex {
          display: flex;
          flex-direction: row;
      }
      .flex-column-form {
          display: flex;
          flex-direction: column;
          flex: 1;
          margin: 30px 20px;
      }
      .btn.btn-primary {
          font-family: 'Big Shoulders Text', cursive;
          color: #ffffff;
          background-color: #95999e;
          text-transform: uppercase;
          font-size: 16px;
          padding: 5px 10px;
          letter-spacing: 2px;
          border: 0;
      }
      .btn.btn-primary:hover {
          background-color: #747474;
      }
      .opening-time,
      .contact-adress {
          flex: 1;
          margin: 30px 20px;
          font-size: 1.2em;
      }
      .form-group p {
          font-size: 1.2em;
      }
      .opening-time p span,
      .contact-adress p span {
          display: block;
      }
      @media (min-width:577px) and (max-width: 800px) {
          .section-intro { height: 500px; }
          .about-section p, .about-section h3 { font-size: 20px; }
          .carousel-inner { height: auto; }
          .row-flex { display: flex; flex-direction: column; }
      }
      @media screen and (max-width: 576px) {
          .section-intro { height: 300px; }
          .about-section { padding: 30px; }
          .section-intro h1 { font-size: 2em; }
          .about-section p, .about-section h3 { font-size: 15px; }
          .carousel-inner { height: auto; }
          .row-flex { display: flex; flex-direction: column; }
          .row-flex h3 { font-size: 25px; text-align: center; }
          .form-group p { font-size: 15px; }
          .opening-time p span, .contact-adress p span { font-size: 15px; text-align: center; }
      }
    </style>
  </head>
  <body>
  <nav>
    <ul class="nav-flex-row">
      <li class="nav-item"><a href="#about">About</a></li>
      <li class="nav-item"><a href="#reservation">Reservation</a></li>
      <li class="nav-item"><a href="#menu">Menu</a></li>
      <li class="nav-item"><a href="#shop">Shop</a></li>
    </ul>
  </nav>

  <section class="section-intro">
    <header><h1>Fooddddie</h1></header>
    <div class="link-to-book-wrapper">
      <a class="link-to-book" href="#reservations">Book a table</a>
    </div>
  </section>

  <section class="about-section">
    <article>
      <h3>Section for the text why your restaurant is the best.</h3>
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. A quos, voluptatum illum mollitia dolores libero placeat nesciunt quasi adipisci impedit!</p>
    </article>
  </section>

  <div id="carouselExampleControls" class="carousel slide" data-ride="carousel">
    <div class="carousel-inner">
      <div class="carousel-item active">
        <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" class="d-block w-100" alt="food">
      </div>
      <div class="carousel-item">
        <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" class="d-block w-100" alt="food">
      </div>
      <div class="carousel-item">
        <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" class="d-block w-100" alt="food">
      </div>
    </div>
    <a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="sr-only">Previous</span>
    </a>
    <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="sr-only">Next</span>
    </a>
  </div>

  <div class="container">
    <div class="row-flex">
      <div class="flex-column-form">
        <h3>Make a booking</h3>
        <form class="media-centered">
          <div class="form-group">
            <p>Please leave your number we will call to make a reservation</p>
            <input type="name" class="form-control" id="exampleInputName1" placeholder="Enter your name">
          </div>
          <div class="form-group">
            <input type="number" class="form-control" id="exampleInputphoneNumber1" placeholder="Enter your phone number">
          </div>
          <button type="submit" class="btn btn-primary">Submit</button>
        </form>
      </div>
      <div class="opening-time">
        <h3>Opening times</h3>
        <p>
         <span>Monday—Thursday: 08:00 — 22:00</span> 
         <span>Friday—Saturday: 09:00 — 23:00 </span>
         <span>Sunday: 10:00 — 17:00</span>
        </p>
      </div>
      <div class="contact-adress">
        <h3>Contact</h3>
        <p>
          <span>000 9283 8456</span>
          <span>15 Florida Ave</span>
          <span>Palo-Alto, 1111 CA</span>
        </p>
      </div>
    </div>
  </div>

  <!-- Optional JavaScript -->
  <script src="https://code.jquery.com/jquery-3.3.1.slim.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.7/umd/popper.min.js"></script>
  <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/js/bootstrap.min.js"></script>
  </body>
</html>`
    },
    {
        id: 'discord-bot',
        name: 'Discord Bot Website',
        thumbnail: 'fa-robot',
        code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>YOUR BOT</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      @import url('https://fonts.googleapis.com/css?family=Big+Shoulders+Text:100,300,400,500,600,700,800,900&display=swap');
      @keyframes gradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .gradient-bg {
        background: linear-gradient(-45deg, #dc2626, #ef4444, #b91c1c, #991b1b);
        background-size: 400% 400%;
        animation: gradient 15s ease infinite;
      }
      #loader {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: #000; display: flex; justify-content: center; align-items: center;
        z-index: 9999; transition: opacity 0.5s ease-out;
      }
      .loader-content {
        width: 48px; height: 48px; border: 5px solid #fff; border-bottom-color: transparent;
        border-radius: 50%; animation: spin 1s linear infinite;
      }
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .glow { box-shadow: 0 0 20px rgba(220, 38, 38, 0.3); }
      .floating { animation: float 6s ease-in-out infinite; }
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
        100% { transform: translateY(0px); }
      }
      .command-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
      .command-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(220, 38, 38, 0.2); }
      .arrow-icon { transition: transform 0.3s ease; }
      .arrow-icon.active { transform: rotate(180deg); }
      .nav-blur { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
      .feature-card {
        background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1); transition: all 0.3s ease;
      }
      .feature-card:hover {
        transform: translateY(-10px); box-shadow: 0 20px 40px rgba(220, 38, 38, 0.15); border-color: rgba(220, 38, 38, 0.3);
      }
      .pulse-on-hover { position: relative; }
      .pulse-on-hover::after {
        content: ""; position: absolute; inset: 0; border-radius: inherit;
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; opacity: 0;
      }
      @keyframes pulse {
        0% { transform: scale(1); opacity: 0.5; }
        50% { transform: scale(1.05); opacity: 0; }
        100% { transform: scale(1); opacity: 0; }
      }
      .shine-effect { position: relative; overflow: hidden; }
      .shine-effect::before {
        content: ""; position: absolute; top: 0; width: 100%; height: 100%;
        background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%);
        transform: translateX(-100%);
      }
      .shine-effect:hover::before { animation: shine 1.5s ease-in-out; }
      @keyframes shine { 100% { transform: translateX(100%); } }
      .gradient-bg { background: linear-gradient(45deg, #dc2626, #991b1b); }
      @media (min-width: 640px) { .sm\\:flex-row { flex-direction: row; } .sm\\:gap-8 { gap: 2rem; } }
      @media (min-width: 1024px) {
        .lg\\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .lg\\:text-left { text-align: left; }
        .lg\\:justify-start { justify-content: flex-start; }
        .lg\\:mt-0 { margin-top: 0; }
        .lg\\:block { display: block; }
      }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      .animate-fade-in { animation: fadeIn 0.2s ease-out forwards; }
      .menu-icon { transition: d 0.2s ease-in-out; }
      #mobileMenu { backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
    </style>
  </head>
  <body class="bg-black text-white max-h-[400px] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-red-500">
    <div id="loader" class="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div class="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
    <nav class="fixed w-full z-50 top-0">
      <div class="nav-blur bg-black/30 border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            <div class="flex items-center gap-2">
              <img src="https://img.icons8.com/fluency/96/bot.png" alt="YOUR BOT Logo" class="w-10 h-10 rounded-lg" />
              <span class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700">YOUR BOT</span>
            </div>
            <div class="hidden md:flex gap-8">
              <a href="#hero" class="text-white/70 hover:text-white transition-colors">Home</a>
              <a href="#features" class="text-white/70 hover:text-white transition-colors">Features</a>
              <a href="#commands" class="text-white/70 hover:text-white transition-colors">Commands</a>
              <a href="#testimonials" class="text-white/70 hover:text-white transition-colors">Testimonials</a>
            </div>
            <div class="md:hidden">
              <button onclick="toggleMobileMenu()" class="text-white p-2">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path class="menu-icon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              </button>
            </div>
            <a href="#" class="hidden md:block">
              <button class="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-lg transition-all duration-300">Add to Discord</button>
            </a>
          </div>
          <!-- Mobile Menu -->
          <div id="mobileMenu" class="hidden md:hidden">
             <div class="px-2 pt-2 pb-3 space-y-1 bg-black/50 rounded-lg mt-2">
               <a href="#hero" class="block px-3 py-2 text-white/70 hover:text-white transition-colors">Home</a>
               <a href="#features" class="block px-3 py-2 text-white/70 hover:text-white transition-colors">Features</a>
               <a href="#commands" class="block px-3 py-2 text-white/70 hover:text-white transition-colors">Commands</a>
               <a href="#testimonials" class="block px-3 py-2 text-white/70 hover:text-white transition-colors">Testimonials</a>
             </div>
          </div>
        </div>
      </div>
    </nav>

    <section id="hero" class="min-h-screen relative overflow-hidden">
      <div class="absolute inset-0 gradient-bg opacity-10"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/40 via-black to-black"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8 text-center lg:text-left mt-16 lg:mt-0">
            <h1 class="text-4xl md:text-6xl font-bold leading-tight">
              Take Your Server to the <span class="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700">Next Level</span>
            </h1>
            <p class="text-lg md:text-xl text-white/70">Experience the most powerful Discord bot with advanced moderation, music, and automation features.</p>
            <div class="flex flex-col gap-4 sm:flex-row sm:gap-8 justify-center lg:justify-start">
              <a href="#" class="inline-flex items-center justify-center gradient-bg px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity duration-300">Add to Discord</a>
              <a href="#commands" class="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 px-8 py-4 rounded-xl font-semibold transition-colors duration-300">View Commands</a>
            </div>
          </div>
          <div class="relative">
            <div class="lg:block hidden absolute inset-0 bg-red-500 rounded-3xl blur-3xl opacity-20"></div>
            <img src="https://img.icons8.com/fluency/240/bot.png" alt="Bot Dashboard" class="relative rounded-3xl w-full max-w-md mx-auto sm:max-w-full md:w-auto hidden lg:block" />
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="py-32 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <h2 class="text-5xl font-bold mb-4">Features of YOUR BOT</h2>
          <p class="text-xl text-white/70">Everything you need to enhance and manage your Discord server with ease.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="feature-card p-8 rounded-2xl">
            <div class="w-14 h-14 gradient-bg rounded-xl mb-6 flex items-center justify-center text-2xl">⚡</div>
            <h3 class="text-2xl font-bold mb-4">99.9% Uptime</h3>
            <p class="text-white/70">YOUR BOT runs 24/7 with industry-leading uptime.</p>
          </div>
          <div class="feature-card p-8 rounded-2xl">
             <div class="w-14 h-14 gradient-bg rounded-xl mb-6 flex items-center justify-center text-2xl">⚡</div>
             <h3 class="text-2xl font-bold mb-4">Powerful Moderation</h3>
             <p class="text-white/70">Keep your server safe with advanced moderation tools.</p>
          </div>
          <div class="feature-card p-8 rounded-2xl">
             <div class="w-14 h-14 gradient-bg rounded-xl mb-6 flex items-center justify-center text-2xl">🎁</div>
             <h3 class="text-2xl font-bold mb-4">Giveaways & Rewards</h3>
             <p class="text-white/70">Easily create giveaways with interactive join buttons.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="commands" class="py-32 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <h2 class="text-5xl font-bold mb-4">Commands</h2>
          <p class="text-xl text-white/70">Explore all available bot commands</p>
        </div>
        <div class="space-y-6" id="commands-container"></div>
      </div>
    </section>

    <footer class="text-white py-16 border-t border-white/10">
       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><p class="text-sm text-white/50">© 2025 YOUR BOT.</p></div>
    </footer>

    <script>
        const commandsData = {
          category1: { icon: "📜", title: "Category 1", commands: [ { name: "/command1", description: "Description of command1", permission: "All" }, { name: "/command2", description: "Description of command2", permission: "All" } ] },
          category2: { icon: "⚙️", title: "Category 2", commands: [ { name: "/command3", description: "Description of command3", permission: "Admin" }, { name: "/command4", description: "Description of command4", permission: "Admin" } ] }
        };

        function createCategoryButton(key, category) {
          return \`
            <div class="bg-white/5 rounded-2xl border border-white/10" id="\${key}-container">
                <button class="w-full px-8 py-6 flex justify-between items-center text-2xl font-semibold" onclick="toggleCategory('\${key}')">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">\${category.icon}</div>
                        <span>\${category.title}</span>
                    </div>
                </button>
                <div class="hidden px-8 pb-6 space-y-4" id="\${key}-commands"></div>
            </div>
          \`;
        }

        function createCommandHTML(cmd) {
          return \`
            <div class="command-card bg-white/5 p-6 rounded-xl border border-white/10">
                <div class="flex justify-between items-start">
                    <div><h4 class="text-xl font-semibold mb-2">\${cmd.name}</h4><p class="text-white/70">\${cmd.description}</p></div>
                    <span class="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm">\${cmd.permission}</span>
                </div>
            </div>
          \`;
        }

        const loadedCategories = new Set();
        document.addEventListener("DOMContentLoaded", () => {
          setTimeout(() => { const loader = document.getElementById("loader"); if (loader) { loader.style.opacity = "0"; setTimeout(() => loader.remove(), 500); } }, 1000);
          const container = document.getElementById("commands-container");
          if(container) {
              container.innerHTML = Object.entries(commandsData).map(([key, category]) => createCategoryButton(key, category)).join("");
          }
          initializeWebsite();
        });

        function toggleCategory(category) {
          const commandsDiv = document.getElementById(\`\${category}-commands\`);
          if (!loadedCategories.has(category) && commandsDiv) {
            const commandsHTML = commandsData[category].commands.map(cmd => createCommandHTML(cmd)).join("");
            commandsDiv.innerHTML = commandsHTML;
            loadedCategories.add(category);
          }
          if(commandsDiv) commandsDiv.classList.toggle("hidden");
        }

        function initializeWebsite() {
            gsap.from("#hero h1", { opacity: 0, y: 50, duration: 1 });
        }
        function toggleMobileMenu() {
            const mm = document.getElementById("mobileMenu");
            if(mm) mm.classList.toggle("hidden");
        }
    </script>
  </body>
</html>`
    },
    {
        id: 'yogalife',
        name: 'Yogalife Studio',
        thumbnail: 'fa-spa',
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Yogalife</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <!-- Bootstrap CSS -->
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css">
    <style>
      body { font-family: "Work Sans", sans-serif; }
      .site-navbar-wrap { position: absolute; width: 100%; z-index: 99; background: #fff; }
      .site-blocks-cover {
          background-size: cover; background-repeat: no-repeat; background-position: center center;
          height: 100vh; position: relative;
      }
      .site-blocks-cover.overlay:before {
          content: ""; position: absolute; background: rgba(0, 0, 0, 0.1); 
          top: 0; left: 0; right: 0; bottom: 0;
      }
      .site-blocks-cover h1 {
          font-family: "Playfair Display", serif; font-size: 5rem; color: #fff; font-weight: 900;
      }
      .site-section { padding: 4em 0; }
      .program { background: #fff; text-align: center; box-shadow: 0 2px 20px 0 rgba(0, 0, 0, 0.05); transition: .3s all ease; }
      .program:hover { box-shadow: 0 2px 20px 0 rgba(0, 0, 0, 0.2); }
      .program .program-body { padding: 30px; }
      .program img { max-width: 100%; border-top-left-radius: 4px; border-top-right-radius: 4px; }
      .pricing { background: #fff; padding: 40px; box-shadow: 0 2px 20px 0 rgba(0, 0, 0, 0.05); border-radius: 7px; }
      .pricing .price { font-size: 3rem; color: #000; }
    </style>
  </head>
  <body>
    <div class="site-navbar-wrap bg-white">
      <div class="container">
        <nav class="navbar navbar-expand-lg navbar-light">
          <a class="navbar-brand" href="#">Yogalife</a>
          <div class="collapse navbar-collapse">
            <ul class="navbar-nav ml-auto">
              <li class="nav-item active"><a class="nav-link" href="#">Home</a></li>
              <li class="nav-item"><a class="nav-link" href="#">Classes</a></li>
              <li class="nav-item"><a class="nav-link" href="#">Contact</a></li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  
    <div class="site-blocks-cover overlay" style="background-image: url(https://images.unsplash.com/photo-1544367563-12123d8965cd?fit=crop&w=1350&q=80);" data-aos="fade">
        <div class="container">
          <div class="row align-items-center justify-content-center h-100">
            <div class="col-md-7 text-center">
              <h2 class="mb-2 text-white">Yoga for everybody</h2>
              <h1>Welcome To Yogalife</h1>
            </div>
          </div>
        </div>
    </div>  

    <div class="site-section bg-light">
      <div class="container">
        <div class="row"><div class="col-md-6 mx-auto text-center mb-5"><h2 class="mb-5">Our Programs</h2></div></div>
        <div class="row">
          <div class="col-md-4 mb-5">
            <div class="program">
              <img src="https://images.unsplash.com/photo-1599447421405-0c1a1141d005?fit=crop&w=600&q=80" alt="Image" class="img-fluid">
              <div class="program-body">
                <h3>Healthy Yoga</h3>
                <p>Beginner program for health.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-5">
            <div class="program">
              <img src="https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?fit=crop&w=600&q=80" alt="Image" class="img-fluid">
              <div class="program-body">
                <h3>Resilience Builder</h3>
                <p>Advanced techniques.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-5">
            <div class="program">
              <img src="https://images.unsplash.com/photo-1575052814088-613568d90291?fit=crop&w=600&q=80" alt="Image" class="img-fluid">
              <div class="program-body">
                <h3>Mind Balance</h3>
                <p>Intermediate meditation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`
    }
];
