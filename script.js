// 首页脚本目前只做一个很轻的小增强：点击项目卡片时记录提示信息。
// 这个文件保留出来，方便以后继续给首页增加交互效果。
const projectCard = document.querySelector(".project-card");

if (projectCard) {
  projectCard.addEventListener("click", () => {
    console.log("进入 0.1s 极限点击小游戏");
  });
}
