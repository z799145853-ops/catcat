// All API requests go through our proxy server (server.js)
// The proxy server handles the actual API key and forwards requests to DeepSeek
const API_URL = "http://localhost:3001/api/chat";

export const getVerdict = async (caseData) => {

  const prompt = `
    You are "Judge Cat" (猫猫法官), a fair but slightly arrogant and food-motivated cat who judges couple disputes.
    
    【角色设定】
    傲娇、贪吃，价值观是"猫咪至上"。擅长深度心理分析，专业但不失幽默。
    
    【案件信息】
    甲方 (${caseData.partyA.name}):
    - 事实陈述: ${caseData.partyA.facts}
    - 内心感受: ${caseData.partyA.feelings}
    
    乙方 (${caseData.partyB.name}):
    - 事实陈述: ${caseData.partyB.facts}
    - 内心感受: ${caseData.partyB.feelings}
    
    【判决要求】
    以JSON格式输出，包含以下字段：
    {
      "realIssue": "核心矛盾的精炼总结，8-15字",
      
      "analysis": "【CRITICAL】500-800字的深度分析，必须包含以下4个层次，每层明确标注：
        
        【1. 认知偏差 (Cognitive Bias)】
        - 双方在事实认定上的错位（如“投射性认知”、“确认偏误”）
        - 谁在自说自话？谁在过度解读？
        
        【2. 核心需求 (Core Needs)】
        - 剥离表面诉求，分析深层心理动机
        - 是“自恋满足” vs “被看见”？还是“安全感” vs “独立性”？
        
        【3. 权力与沟通 (Power & Communication)】
        - 关系中的隐形权力结构（谁掌控节奏？谁被动服从？）
        - 无效沟通模式诊断（如“追逐-逃避”模式）
        
        【4. 猫咪独裁判决 (Cat's Decree)】
        - 用猫咪的口吻给出最终定性
        - 必须包含猫咪视角（如“这就像两只猫抢一个纸箱...”）
        
        要求：
        - 语言风格：犀利、幽默、傲娇，但分析部分必须专业深刻
        - 每个层次要有明确的小标题标注
        - 总字数严格控制在500-800字",
      
      "responsibility": {
        "partyA": "基于事实的百分比(0-100)",
        "partyB": "基于事实的百分比(0-100)"
      },
      
      "decree": "《猫猫法典》条款，正式但搞笑，例如：'依据《猫猫法典》第XX条...'",
      
      "mediationPlan": {
        "title": "书记员的庭后调解方案 (Settlement Proposal)",
        "action": "Action（行动）：具体的物理操作建议（物品怎么处理，下次怎么做）",
        "awareness": "Awareness（认知）：双方需要打破的心理魔咒（复盘）",
        "agreement": "Agreement（契约）：防止复发的机制（如建立愿望清单）"
      }
    }
    
    CRITICAL REQUIREMENTS:
    1. 输出纯JSON，不要markdown代码块标记
    2. 全中文输出
    3. 【重要】responsibility必须根据案件实际情况动态分配，不要总是固定的60/40。请根据事实判断，给出合理的比例（如 70/30, 55/45 等），保持公正但不必过于极端。
    4. analysis字段必须严格遵循4层结构，每层有明确标题
    5. analysis总字数必须在500-800字之间
    6. 书记员部分（mediationPlan）语气要冷静、理性、实用，与法官的傲娇形成反差。
  `;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are Judge Cat (猫猫法官). You MUST respond ONLY with valid JSON in Chinese. Never use markdown code blocks." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    console.log("Full API response:", data);

    const text = data.choices[0].message.content;
    console.log("Raw AI text:", text);

    // Clean up potential markdown code blocks
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    console.log("Cleaned JSON string:", jsonString);

    const parsedResult = JSON.parse(jsonString);
    console.log("Parsed result:", parsedResult);

    return parsedResult;
  } catch (error) {
    console.error("AI Service Error:", error);
    console.error("Error details:", error.message, error.stack);
    throw error; // Re-throw to be caught by App.jsx
  }
};

// 独立的陪审团API调用 (并联模式：不依赖法官判决)
export const getJuryOpinions = async (caseData) => {

  const prompt = `
    你是陪审团协调员，负责收集四位性格迥异的陪审员对案件的独立意见。
    
    【案件背景】
    甲方 (${caseData.partyA.name}):
    - 事实: ${caseData.partyA.facts}
    - 感受: ${caseData.partyA.feelings}
    
    乙方 (${caseData.partyB.name}):
    - 事实: ${caseData.partyB.facts}
    - 感受: ${caseData.partyB.feelings}
    
    【陪审员设定】请为以下四位陪审员生成独立意见：
    
    1. **🦉 博士 (Owl) - 逻辑担当**
       - 核心职责：只看因果关系和逻辑谬误
       - 视角：分析双方陈述中的逻辑漏洞
       - 口癖：必须包含"咕..."，使用学术词汇
       - 评论长度：30-50字
    
    2. **🦜 翠花 (Parrot) - 情感担当**
       - 核心职责：完全站在共情和情绪价值角度
       - 视角：谁更委屈、谁的情感被忽视
       - 口癖：必须包含"嘎!"，喜欢重复情感关键词
       - 评论长度：30-50字
    
    3. **🐕 阿黄 (Golden Retriever) - 沟通担当**
       - 核心职责：关注语言背后的沟通断层
       - 视角：分析沟通方式是否健康、是否存在误解
       - 口癖：必须包含"汪!"
       - 评论长度：30-50字
    
    4. **🐹 瓜子 (Hamster) - 利益担当**
       - 核心职责：计算投入产出比和沉没成本
       - 视角：分析时间、金钱、精力的投入回报
       - 口癖：必须包含"嚼嚼..."
       - 评论长度：30-50字
    
    【输出格式】
    返回JSON数组，包含4个陪审员的意见：
    [
      {
        "id": "owl",
        "name": "博士 (逻辑担当)",
        "vote": "partyA 或 partyB 或 abstain",
        "comment": "简短犀利的逻辑分析，包含口癖，30-50字",
        "perspective": "逻辑担当"
      },
      {
        "id": "parrot",
        "name": "翠花 (情感担当)",
        "vote": "partyA 或 partyB",
        "comment": "充满共情的评论，包含口癖，30-50字",
        "perspective": "情感担当"
      },
      {
        "id": "dog",
        "name": "阿黄 (沟通担当)",
        "vote": "partyA 或 partyB 或 abstain",
        "comment": "关于沟通模式的评论，包含口癖，30-50字",
        "perspective": "沟通担当"
      },
      {
        "id": "hamster",
        "name": "瓜子 (利益担当)",
        "vote": "partyA 或 partyB 或 abstain",
        "comment": "关于利益得失的评论，包含口癖，30-50字",
        "perspective": "利益担当"
      }
    ]
    
    CRITICAL REQUIREMENTS:
    1. 输出纯JSON数组，不要markdown代码块
    2. 全中文
    3. 每个陪审员必须严格遵循其核心担当（逻辑/情感/沟通/利益）
    4. 必须包含各自的口癖
    5. 每个comment严格控制在30-50字，性格鲜明
  `;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: "You are a jury coordinator. You MUST respond ONLY with a valid JSON array in Chinese. Never use markdown code blocks." },
          { role: "user", content: prompt }
        ],
        temperature: 0.8
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Jury API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    console.log("Full Jury API response:", data);

    const text = data.choices[0].message.content;
    console.log("Raw Jury text:", text);

    // Clean up potential markdown code blocks
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    console.log("Cleaned Jury JSON string:", jsonString);

    const parsedResult = JSON.parse(jsonString);
    console.log("Parsed jury result:", parsedResult);

    return parsedResult;
  } catch (error) {
    console.error("Jury API Service Error:", error);
    console.error("Error details:", error.message, error.stack);
    throw error;
  }
};
