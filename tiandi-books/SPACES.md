# Copilot Space 配置说明

博客「天地 → AI 练习」里的卡片读取 `data/tiandi.yaml` 的 `spaces` 列表。把 `url` 中的 `REPLACE_WITH_NUMBER` 换成真实 Space 编号后，卡片自动变成可点击入口。

## 用 TCM.Skill 建三个 Space

完整步骤与可粘贴的 Instructions 见 **SPACE-INSTRUCTIONS.md**。摘要：

1. 把 `TCM.Skill-main.zip` 解压后的包推到公开仓库（如 `JiaYi-tcm/tcm-skill`），访客是 view-only，源必须公开才看得到。
2. 建三个个人 Space：辨证带练 / 经典背诵 / 方药抽问，分别按 `SPACE-INSTRUCTIONS.md` **附加公开仓库**、粘贴 Instructions。不要逐个勾选文件——单文件全文载入上下文，会报 `Reference size exceeded`；仓库是检索式引用。
3. **不要上传整个 `sources/`（28.8MB）**：Space 有上下文大小限制；skill 本身也规定原书只作引用与临时研读，不作用药依据。
4. 分享方式选 **Anyone with link**，默认 view-only。
5. 复制 Space 链接，填回 `data/tiandi.yaml` 对应条目的 `url`。

访客点击卡片后，用 GitHub 账号登录，并需已开通 Copilot（Free 即可）。提问计入访客自己的 Copilot 额度。

