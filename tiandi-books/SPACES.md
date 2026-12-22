# Copilot Space 配置说明

博客「天地 → AI 练习」里的卡片读取 `data/tiandi.yaml` 的 `spaces` 列表。把 `url` 中的 `REPLACE_WITH_NUMBER` 换成真实 Space 编号后，卡片自动变成可点击入口。

## 用 TCM.Skill 建一个 Space

完整步骤与可粘贴的 Instructions 见 **SPACE-INSTRUCTIONS.md**。摘要：

1. 把 `TCM.Skill` 解压后的 `skill-中医/` 目录（只含 `SKILL.md` 与 `references/`，**不含 28.8MB 的 `sources/`**）推到公开仓库（如 `JiaYi-tcm/tcm-skill`），访客是 view-only，源必须公开才看得到。
2. 建一个 Space「中医」，按 `SPACE-INSTRUCTIONS.md` **附加公开仓库**、粘贴 Instructions。不要逐个勾选文件——单文件全文载入上下文，会报 `Reference size exceeded`；仓库是检索式引用。
3. **不要上传整个 `sources/`（28.8MB）**：Space 有上下文大小限制；skill 本身也规定原书只作引用与临时研读，不作用药依据。
4. 分享方式选 **Anyone with link**，默认 view-only。
5. 复制 Space 链接，填回 `data/tiandi.yaml` 对应条目的 `url`。

TCM.Skill 本就是一个「家庭中医参谋」，辨证、背诵、方药、针灸、经典、温病、医家方论都在里面，**一个 Space 装下全部功能**，不再拆多个。

访客点击卡片后，用 GitHub 账号登录，并需已开通 Copilot（Free 即可）。提问计入访客自己的 Copilot 额度。

