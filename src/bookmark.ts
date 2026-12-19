import type { Entry } from "../contracts/entry";

export const noticeRoute = "/management-entry";
export const managementTitle = "这是管理端书签";

export function bookmarkNotice(entry: Entry, mode: "web" | "demo") {
  if (entry !== "management") return null;
  const web = mode === "web";
  return {
    title: managementTitle,
    description: web
      ? "为保护队员资料，旧书签不会直接打开档案。请进入管理端登录，再按权限查找所需功能。"
      : "演示中无法打开管理端。请向队伍确认办理入口。",
    action: web
      ? { href: "/admin/#/login", rel: "noreferrer", label: "进入管理端" } as const
      : null
  };
}
