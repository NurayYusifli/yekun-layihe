let main = document.querySelector('.main');
let logo = document.querySelector('.logo');
let other_cards = document.querySelector('.other_cards');
let Restaurants_cards = document.querySelector('.Restaurants_cards');
let search_results = document.querySelector('.search_results');

let Home = document.querySelector('.Home');
let Restaurants = document.querySelector('.Restaurants');
let Search = document.querySelector('.Search');
let Menu = document.querySelector('.Menu');
let comment = document.querySelector('.Comment');
let Favorite = document.querySelector('.Favorite');
let Login = document.querySelector('.Login');

let Home_link = document.querySelector('.Home_link');
let Restaurants_link = document.querySelector('.Restaurants_link');
let Search_link = document.querySelector('.Search_link');
let Menu_link = document.querySelector('.Menu_link');
let Comment_link = document.querySelector('.Comment_link');
let Favorite_link = document.querySelector('.Favorite_link');
let Login_link = document.querySelector('.Login_link');



function none() {
    main.style.display = "none";
    Home.style.display = "none";
    Restaurants.style.display = "none";
    Menu.style.display = "none";
    comment.style.display = "none";
    Search.style.display = "none";
    Favorite.style.display = "none";
    Login.style.display = "none";
}


Home_link.addEventListener('click', ()=>{
    none();
    main.style.display = "grid";
});

Restaurants_link.addEventListener('click', (e)=>{
    none();
    let href = e.target.getAttribute('href');
    if(href == '#Restaurants'){
        Restaurants.style.display = "flex";
        
    }
});

Search_link.addEventListener('click', (e)=>{
    none();
    let href = e.target.getAttribute('href');
    if(href == '#Search'){
        Search.innerHTML = `
            <input class="input" placeholder="Search Restaurant" />
        `;
        Search.style.display = "flex";
    }
});

Search.addEventListener('input', (e) => {

    let search_text = e.target.value.toLowerCase().trim();
    if (search_text == "") {
        return;
    }

    fetch('https://layihe-backend.vercel.app/')
        .then((result) => result.json())
        .then((data) => {
            let search_results = document.querySelector('.search_results');
            if (!search_results) {
                search_results = document.createElement('div');
                search_results.className = 'other_cards search_results';
                Search.append(search_results);
            }
            search_results.innerHTML = "";

            let filter_menu = data.filter(restaurant_res => {
                let name_filter = restaurant_res.name.toLowerCase().includes(search_text);

                let menu_filter = restaurant_res.menu.some((section )=> {
                    return section.items.some((item) =>{ 
                        return item.dish.toLowerCase().includes(search_text)
                    })
                });

                return name_filter || menu_filter;
            });

            if (filter_menu.length > 0) {
                filter_menu.forEach((restaurant_res) => {
                    let card_div = document.createElement('div');
                    card_div.className = 'card';
                    card_div.innerHTML = `
                        <img class="img" src="${restaurant_res.image_link}" />
                        <img class="heart_img" src="http://clipart-library.com/images/kT8ngkjXc.png" />
                        <p class="name">Name: ${restaurant_res.name}</p>
                        <a class="card_menu" href="#Menu">Menu</a>
                        <a class="card_comment" href="#Comment" >Comment</a>
                        <a class="location" href="${restaurant_res.location.address}" target="_blank">Location</a>
                    `;
                    card_div.querySelector('.card_comment').addEventListener('click', (e) => {
                        e.preventDefault();
                        none();
                        comment.style.display = "flex";
                        add_comment(restaurant_res);
                    });
                    card_div.querySelector('.card_menu').addEventListener('click', (e) => {
                        e.preventDefault();
                        none();
                        Menu.style.display = "flex";
                        Menu_page(restaurant_res);
                    });
                    search_results.append(card_div);
                });
            } else {
                search_results.innerHTML = "<p>Heç bir restoranın menyusunda bu yemək tapılmadı.</p>";
            }
        });
});


function function_cards() {
    fetch('https://layihe-backend.vercel.app/')
        .then((result) => result.json())
        .then((data) => {
            for (let i = 1; i <= 10; i++) {
                let names = document.querySelectorAll('.name_' + i);
                let locations = document.querySelectorAll('.location_' + i);

                names.forEach(e => {
                    e.innerText = "Name: " + data[i-1].name;
                });

                locations.forEach(e => {
                    e.href = data[i-1].location.address;
                });
            }
        })
}
function_cards();

function otherCards () {
    fetch('https://layihe-backend.vercel.app/')
        .then((result) => result.json())
        .then((data) => {
            other_cards.innerHTML = ""; 
            data.forEach((restaurant_res) => {
                let card_div = document.createElement('div');
                card_div.className = 'card';

                card_div.innerHTML = `
                    <img class="img" src="${restaurant_res.image_link}" />
                    <img class="heart_img" src="http://clipart-library.com/images/kT8ngkjXc.png" />
                    <p class="name">Name: ${restaurant_res.name}</p>
                    <a class="card_menu" href="#Menu">Menu</a>
                    <a class="card_comment" href="#Comment">Comment</a>
                    <a class="location" href="${restaurant_res.location.address}" target="_blank">Location</a>
                `;
                heart();
                card_div.querySelector('.card_comment').addEventListener('click', (e) => {
                    e.preventDefault();
                    none();
                    comment.style.display = "flex";
                    add_comment(restaurant_res); 
                });
                
                card_div.querySelector('.card_menu').addEventListener('click', (e) => {
                    e.preventDefault();
                    Menu_page(restaurant_res);

                });
                other_cards.append(card_div);
            });
            
        });
}

otherCards ();

function home_cards() {
    fetch('https://layihe-backend.vercel.app/')
        .then((result) => result.json())
        .then((data) => {
            let homeCards = document.querySelectorAll('.main .card');
            
            homeCards.forEach((card, index) => {
                let nameElement = card.querySelector('.name_1, .name_2, .name_3');
                let locationLink = card.querySelector('.location_1, .location_2, .location_3');
                
                if(data[index]) {
                    if(nameElement) nameElement.innerText = "Name: " + data[index].name;
                    if(locationLink) locationLink.href = data[index].location.address;

                    card.querySelector('.card_menu').addEventListener('click', (e) => {
                        e.preventDefault();
                        Menu_page(data[index]);
                    });
                    card.querySelector('.card_comment').addEventListener('click', (e) => {
                        e.preventDefault();
                        none();
                        comment.style.display = "flex";
                        add_comment(data[index]);
                    });
                }
            });
        });
}
home_cards();



function Menu_page(restaurant) {
    none(); 
    Menu.style.display = "flex";

    let html_text = `
        <div class="menu_container">
            <div class="menu_header">
                <button class="Back">⬅ Back</button>
                <h2 class="menu_title">${restaurant.name} - MENYU</h2>
            </div>
            <div class="menu_list">
        
    `;

    restaurant.menu.forEach(section => {
        html_text += `<h3 class="category_title">${section.category}</h3>`;
        section.items.forEach(item => {
            html_text += `
                <div class="menu-item">
                    <span class="dish_name">${item.dish}</span>
                    <span class="dish_price"><b>${item.price_AZN} AZN</b></span>
                </div>
            `;
        });
    });

    html_text += `
            </div>
        </div>
    `;

    Menu.innerHTML = html_text;

    let Back = document.querySelector('.Back');
    Back.addEventListener('click', ()=>{
        none();
        Restaurants.style.display = "flex";
    })
     
}

function add_comment(restaurant) {
    none();
    comment.style.display = "flex";
    comment.innerHTML = `
        <div class="menu_container">
            <div class="menu_header">
                <button class="Back_Comment">⬅ Back</button>
                <h2 class="menu_title">${restaurant.name} - Rəylər</h2>
            </div>
            <div class='all_comment'></div>
        </div>
    `;

    let all_comment = document.querySelector('.all_comment');

    if (restaurant.reviews && restaurant.reviews.length > 0) {
        restaurant.reviews.forEach((e) => {
            let comment_div = document.createElement('div');
            comment_div.className = 'comment_card'; 

            comment_div.innerHTML = `
                <div class="comment_header">
                    <div class="user_name"><strong>${e.user}</strong></div>
                    <div class="rating_stars">${"★".repeat(e.rating)}${"☆".repeat(5 - e.rating)}</div>
                </div>
                <p class="comment_text">${e.comment}</p>
                <div class="comment_date">${e.date}</div>
            `;
            all_comment.append(comment_div);
        });
    } else {
        all_comment.innerHTML = "<p style='color: white; text-align: center;'>Bu restoran üçün hələ rəy yazılmayıb.</p>";
    }

    document.querySelector('.Back_Comment').addEventListener('click', () => {
        none();
        Restaurants.style.display = "flex";
    });
}


function heart() {

    let heart_img = document.querySelectorAll('.heart_img');

    heart_img.forEach((heart) => {

        heart.addEventListener('click', (e) => {
            const white_Heart = 'http://clipart-library.com/images/kT8ngkjXc.png';
            const red_Heart = 'https://www.clker.com/cliparts/x/N/m/H/Q/a/small-red-heart-with-transparent-background-md.png';

            if (e.target.src === white_Heart) {
                e.target.src = red_Heart;
            } else {
                e.target.src = white_Heart;
            }
        });
    });
}
heart();



Login_link.addEventListener('click', (e) => {
    e.preventDefault();
    none();
    Login.style.display = "flex";
    Login_page();
});

function Login_page() {
    Login.innerHTML = `
        <div class='login_main'>
            <div class="login_div">
                <h2 class="form_title">Login</h2>
                <input type="text" class="username_input" placeholder="Username">
                <input type="password" class="password_input" placeholder="Password">
                <button class="submit">Sign In</button>
                <p class="login_text">Don't have an account? Register</p>
            </div>
            <div class='warning'></div>
        </div>
    `;

    let form_title = document.querySelector('.form_title');
    let username_input = document.querySelector('.username_input');
    let password_input = document.querySelector('.password_input');
    let submit = document.querySelector('.submit');
    let login_text = document.querySelector('.login_text');
    let warning = document.querySelector('.warning');
    let login_mode = true;

    login_text.addEventListener('click', () => {
        login_mode = !login_mode;
        warning.innerText = "";
        form_title.innerText = login_mode ? "Login" : "Register";
        submit.innerText = login_mode ? "Sign In" : "Sign Up";
        login_text.innerText = login_mode ? "Don't have an account? Register" : "Already have an account? Login";
    });

    submit.addEventListener('click', () => {
        let username_value = username_input.value.trim();
        let password_value = password_input.value.trim();
        warning.innerText = "";

        if (username_value == "" || password_value == "") {
            warning.innerText = 'Bütün xanaları doldurun!';
            return;
        }

        let users = JSON.parse(localStorage.getItem('users')) || [];

        if (login_mode) {
            let found_user = users.find(u => u.username == username_value && u.password == password_value);
            if (found_user) {
                localStorage.setItem('active_user', JSON.stringify(found_user));
                warning.style.color = "green"; 
                warning.innerText = "Xoş gəldiniz, " + username_value + "!";
                location.reload(); 
            } else {
                warning.innerText = 'İstifadəçi adı və ya şifrə səhvdir!';
            }
        } else {
            let user_exists = users.some(u => u.username == username_value);
            if (user_exists) {
                warning.innerText = "Bu istifadəçi adı artıq mövcuddur!";
            } else {
                users.push({ username: username_value, password: password_value });
                localStorage.setItem('users', JSON.stringify(users));
                warning.style.color = "green";
                warning.innerText = "Qeydiyyat tamamlandı! İndi daxil ola bilərsiniz.";
                login_mode = true;
                Login_page(); 
            }
        }
    });
}

function check_in() {
    let active_user = JSON.parse(localStorage.getItem('active_user'));
    if (active_user) {
        Login_link.innerText = "Logout (" + active_user.username + ")";
        Login_link.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('active_user');
            location.reload();
        });
    }
}
check_in();


