let btns = document.querySelectorAll(".bottom_header_content button");
let status_area = document.querySelector(".status_area");
let calls_area = document.querySelector(".calls_area");
let contact_list = document.querySelector(".contact_list");
let community_area = document.querySelector(".community_area");
let chatbtns = document.querySelector(".chatbtns");
let status_btns = document.querySelector(".status_btns");
let call_btns = document.querySelector(".call_btns");
let user_contact_list = document.querySelectorAll(".user_contact_list li");
let contact_chat_area = document.querySelector(".contact_chat_area")
let back_btn = document.querySelector(".back_btn")
btns.forEach((element) => {
  element.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    if (element.id === "status") {
      status_area.style.left = "0";
      contact_list.style.left = "-100%";
      calls_area.style.left = "100%";
      community_area.style.left = "-100%";
      element.classList.add("active");
      chatbtns.style.display = "none";
      status_btns.style.display = "block";
      call_btns.style.display = "none";
    } else if (element.id === "chats") {
      status_area.style.left = "100%";
      contact_list.style.left = "0%";
      calls_area.style.left = "100%";
      community_area.style.left = "-100%";
      element.classList.add("active");
      chatbtns.style.display = "block";
      status_btns.style.display = "none";
      call_btns.style.display = "none";
    } else if (element.id === "calls") {
      calls_area.style.left = "0";
      status_area.style.left = "-100%";
      contact_list.style.left = "-100%";
      community_area.style.left = "-100%";
      element.classList.add("active");
      chatbtns.style.display = "none";
      status_btns.style.display = "none";
      call_btns.style.display = "block";
    } else {
      calls_area.style.left = "100%";
      status_area.style.left = "100%";
      contact_list.style.left = "100%";
      community_area.style.left = "0%";
      element.classList.add("active");
      chatbtns.style.display = "none";
      status_btns.style.display = "none";
      call_btns.style.display = "none";
    }
  });
});

user_contact_list.forEach((element, index) => {
  element.setAttribute("id", `contact_btn${index}`);
  element.addEventListener('click', ()=>{
    
    contact_chat_area.style.display ="block";
    
  })
});
back_btn.addEventListener('click', ()=>{
  contact_chat_area.style.display ="none"
})