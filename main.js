  let isLogin = true;
    let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    let selectedFriend = null;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    function toggleForm(){

      isLogin = !isLogin;

      document.getElementById("formTitle").innerText =
        isLogin ? "Login" : "Register";

      document.querySelector(".auth-box button").innerText =
        isLogin ? "Login" : "Register";

      document.getElementById("toggleText").innerHTML =
        isLogin
        ? `Don't have an account?
           <span onclick="toggleForm()">Register</span>`
        : `Already have an account?
           <span onclick="toggleForm()">Login</span>`;
    }

    function submitForm(){

      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if(!username || !password){
        alert("Fill all fields");
        return;
      }

      if(isLogin){

        const user = users.find(
          u => u.username === username && u.password === password
        );

        if(!user){
          alert("Invalid credentials");
          return;
        }

        currentUser = user;

        localStorage.setItem(
          "currentUser",
          JSON.stringify(currentUser)
        );

        loadChatApp();

      }else{

        const exists = users.find(
          u => u.username === username
        );

        if(exists){
          alert("User already exists");
          return;
        }

        const newUser = {
          id: Date.now(),
          username,
          password
        };

        users.push(newUser);

        localStorage.setItem(
          "users",
          JSON.stringify(users)
        );

        alert("Registration successful");

        toggleForm();
      }

    }

    function loadChatApp(){

      document.getElementById("authContainer").style.display = "none";
      document.getElementById("chatApp").style.display = "flex";

      renderFriends();
    }

    function renderFriends(){

      const friendsList = document.getElementById("friendsList");

      friendsList.innerHTML = "";

      users
      .filter(user => user.username !== currentUser.username)
      .forEach(friend => {

        const div = document.createElement("div");

        div.className = "friend";

        div.innerText = friend.username;

        div.onclick = () => {
          selectedFriend = friend;

          document.querySelectorAll(".friend")
          .forEach(f => f.classList.remove("active"));

          div.classList.add("active");

          document.getElementById("chatWith").innerText =
            "Chat with " + friend.username;

          renderMessages();
        };

        friendsList.appendChild(div);

      });

    }

    function renderMessages(){

      const messagesContainer =
        document.getElementById("messages");

      messagesContainer.innerHTML = "";

      const chatMessages = messages.filter(msg =>

        (msg.sender === currentUser.username &&
         msg.receiver === selectedFriend.username)

         ||

        (msg.sender === selectedFriend.username &&
         msg.receiver === currentUser.username)

      );

      chatMessages.forEach(msg => {

        const div = document.createElement("div");

        div.classList.add("message");

        if(msg.sender === currentUser.username){
          div.classList.add("sent");
        }else{
          div.classList.add("received");
        }

        div.innerHTML = `
          <p>${msg.text}</p>
          <small>${msg.time}</small>
        `;

        messagesContainer.appendChild(div);

      });

    }

    function sendMessage(){

      if(!selectedFriend){
        alert("Select a friend");
        return;
      }

      const input =
        document.getElementById("messageInput");

      const text = input.value;

      if(text.trim() === ""){
        return;
      }

      const message = {
        id: Date.now(),
        sender: currentUser.username,
        receiver: selectedFriend.username,
        text,
        time: new Date().toLocaleTimeString()
      };

      messages.push(message);

      localStorage.setItem(
        "messages",
        JSON.stringify(messages)
      );

      input.value = "";

      renderMessages();

    }

    function logout(){

      localStorage.removeItem("currentUser");

      location.reload();

    }

    if(currentUser){
      loadChatApp();
    }git i