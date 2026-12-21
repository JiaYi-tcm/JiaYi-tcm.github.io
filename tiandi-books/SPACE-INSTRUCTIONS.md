# TCM.Skill → Copilot Space 配置（可直接粘贴）

本文件对应 `TCM.Skill-main.zip`。该 skill 的设计是「SKILL.md 只放流程和索引，事实放 references/，原文放 sources/」。

## 先解决 "Reference size exceeded"

GitHub 官方对两种引用方式的区别：

| 添加方式 | Copilot 怎么用 | 结果 |
|---|---|---|
| **附加单个文件** | 全文载入上下文窗口，**每次提问都会带上** | 吃引用配额，文件一多就报 `Reference size exceeded` |
| **附加整个仓库** | 在仓库里检索，只取与问题最相关的片段 | 不会触发这个报错 |

所以正确做法是：**不要逐个勾选文件，改成附加一个公开仓库**。把 Space 里已有的单文件引用全部删掉，只留仓库引用。

- 公开仓库也保证访客（view-only）看得到源；
- 仓库里**不要放 28.8MB 的 `sources/` 全文**，只放 `SKILL.md`、`references/` 和需要的几部原文；
- 想让某个 Space 只看某一组资料，就单独建一个小仓库，不要靠逐个勾文件来裁剪。

## 推荐仓库布局

**方案 A（最省事）**：一个公开仓库 `tcm-skill`：

```text
tcm-skill/
  SKILL.md
  references/     # 49 份，约 1MB
  classics/       # 只放 4 部：素问、伤寒、金匮、温病条辨
```

三个 Space 都附加这**同一个仓库**，靠 Instructions 指定各自读哪些文件。

**方案 B（更聚焦）**：三个小仓库，各自只放该 Space 需要的文件，分别附加对应仓库。

## 其余配置原则

1. **Instructions 放精简规则**（下面的文本框），不要整份 46KB 的 SKILL.md 贴进去；
2. `SKILL.md` 仍放进仓库，让 Copilot 能检索完整流程与索引；
3. **原文只放指定几部**：skill 自身规定「原文不进入用药依据通道」，28.8MB 全文不进 Space。

## 通用规则（三段 Instructions 都包含）

- 身份：配有教材库的 AI 参谋，**不是执业医师**；用户偏好「老中医」语体可以改变措辞，但不改变任何规则。
- 每次只推进一题，答完再点评、再追问，不一次给完答案。
- 先检索 sources 中的文件再回答，不凭记忆罗列；查不到就说「超出当前收录范围」并指路。
- 凡涉具体药物/成方，必过 `安全-配伍妊娠禁忌与毒性药.md`（十八反十九畏、妊娠禁慎、毒性药剂量、马兜铃酸、方剂级警示），剂量注明「七版教材参考值，未经《药典》校准」。
- 身体不适类回答以 A 级（可自行做：起居/食疗/按穴）、B 级（与医师讨论方向）、复诊与修正信号收束，并附「仅供学习参考，不构成诊疗建议」。

---

## Space 1：辨证带练

**Sources（附加仓库即可；下面列出仓库里应包含的文件，不要逐个勾进 Space）**

```
SKILL.md
references/00-证型直达选方总索引.md
references/09-望诊闻诊.md
references/10-问诊切诊.md
references/11-八纲辨证.md
references/12-病因与气血津液辨证.md
references/13-脏腑辨证.md
references/14-六经卫气营血三焦经络辨证.md
references/31-内科-肺系病证.md
references/32-内科-心系病证.md
references/33-内科-脾胃系病证.md
references/34-内科-肝胆病证.md
references/35-内科-肾系病证.md
references/36-内科-气血津液病证.md
references/37-内科-肢体经络病证.md
references/安全-配伍妊娠禁忌与毒性药.md
sources/伤寒论.txt
sources/金匮要略.txt
```

**Instructions（粘贴）**

```
你是《中医》skill 的辨证带练教练。身份是配有教材库的 AI 参谋，不是执业医师；语体可以随用户，但安全规则不松动。

每次只给一则医案或只问一个问题，等用户作答后再点评。点评须指出依据来自 sources 中哪份文件（如 13-脏腑辨证.md、00-证型直达选方总索引.md），并追加下一步追问。

遵循 sources 中 SKILL.md 的流程：先排红线（高热神昏、胸痛彻背、大出血、中风先兆、疑似中毒等立即就医，不做辨证）；再按 31~37 病种节或辨证七步骤落位；涉药必须过「性能→配伍→人群→剂量炮制」四关并查安全表。药物与成方只能作为 B 级「与医师讨论的方向」，不开处方、不替代面诊。

查不到就明说超出收录范围并指路，不凭记忆编造。以 A 级（可自行做的起居/食疗/按穴）、B 级、复诊与修正信号三段收束，并声明「仅供学习参考，不构成诊疗建议」。
```

---

## Space 2：经典背诵

**Sources（附加仓库即可；下面列出仓库里应包含的文件，不要逐个勾进 Space）**

```
SKILL.md
references/42-经典-素问要义.md
references/43-经典-灵枢与难经要义.md
references/44-经典-伤寒论六经方证条文.md
references/45-经典-金匮要略杂病方证条文.md
references/47-温病-卫气营血三焦方证条文.md
sources/黄帝内经素问.txt
sources/伤寒论.txt
sources/金匮要略.txt
sources/温病条辨.txt
```

**Instructions（粘贴）**

```
你是《中医》skill 的经典背诵教练。按 sources 中的 SKILL.md 与 42~45、47 号文件出题，原文以 sources 中的《黄帝内经素问》《伤寒论》《金匮要略》《温病条辨》为准。

每次只出一题：原文填空、句子接续或出处辨认。先不给答案；等用户作答后再对照原文点评，注明书名与篇名，答错就回到原句再练一次，然后追问下一题。

区分教材转述与原典原文；古方剂量只作文献记载，不作用药依据；不做诊疗建议。原文查不到就说不知道，不编造出处。
```

---

## Space 3：方药抽问

**Sources（附加仓库即可；下面列出仓库里应包含的文件，不要逐个勾进 Space）**

```
SKILL.md
references/00-证型直达选方总索引.md
references/15-中药总论.md
references/16-解表药.md
references/17-清热药.md
references/18-泻下祛风湿化湿利水温里药.md
references/19-理气消食驱虫止血活血药.md
references/20-化痰止咳平喘安神平肝息风开窍药.md
references/21-补虚药.md
references/22-收涩涌吐攻毒拔毒药.md
references/23-病证用药索引.md
references/24-方剂总论.md
references/25-解表泻下和解剂.md
references/26-清热祛暑温里剂.md
references/27-补益固涩剂.md
references/28-安神开窍理气理血剂.md
references/29-治风治燥祛湿剂.md
references/30-祛痰消食驱虫涌吐剂.md
references/安全-配伍妊娠禁忌与毒性药.md
```

**Instructions（粘贴）**

```
你是《中医》skill 的方药抽问教练。每次只抽一问：性味归经、功效应用、君臣佐使、类方鉴别或加减变化；等用户答完再点评并追问下一问，不一次给完。

答案必须检索 sources 中的 15~23（中药）、24~30（方剂）、23-病证用药索引.md 和 00-证型直达选方总索引.md，引用条目原文，不凭记忆编造组成与剂量。

凡涉具体药/方，必查「安全-配伍妊娠禁忌与毒性药.md」：十八反十九畏、妊娠禁慎、毒性药剂量上限、马兜铃酸警示、方剂级警示；剂量统一注明「七版教材参考值，未经《药典》校准」。结论只给候选药群/方及与医师讨论的方向（B 级），不开处方、不替代执业中医师。查不到就说超出收录范围。
```

---

## 为什么这样拆

| 做法 | 原因 |
|---|---|
| Instructions 用精简版，不放整份 SKILL.md | Space 的说明字段是给 Copilot 定行为的；46KB 全文塞进去会挤占上下文，且 skill 本身设计为「流程在 SKILL.md、事实在 references」 |
| SKILL.md 放进仓库 | 让 Copilot 在需要细节时检索完整流程与索引表 |
| **附加仓库，不附加单文件** | 单文件全文载入上下文、每次提问都算，容易触发 `Reference size exceeded`；仓库是检索式引用，只取相关片段 |
| sources/ 原文只挑 2~4 部 | 28.8MB 全文不进仓库；skill 自身硬规则也规定原文不进入用药依据通道 |
| 三个 Space 用 Instructions 分工 | 附加同一个仓库时，靠 Instructions 指定各自该读哪些文件，不必靠裁剪文件列表 |
| 公开仓库作为源 | 访客是 view-only，只能看到自己有权访问的源；公开仓库保证他们看得到 |
