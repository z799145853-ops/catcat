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
      
      "analysis": "【CRITICAL】500-800字的深度分析，必须包含以下5个层次，每层明确标注：
        
        【1. 表层冲突】（约100字）
        - 直接触发点是什么
        - 双方各自的立场和诉求
        
        【2. 深层心理动机】（150-200字）
        - 甲方真正的恐惧是什么？未被满足的核心情感需求？
        - 乙方真正的恐惧是什么？未被满足的核心情感需求？
        - 这个冲突触碰到了什么深层伤口（安全感/价值感/归属感等）
        
        【3. 沟通模式诊断】（150-200字）
        - 双方的表达方式有什么特征（攻击型/回避型/被动攻击型等）
        - 倾听能力如何（是否真正听懂对方的需求）
        - 存在什么恶性互动循环（如：要求-退缩-更要求-更退缩）
        
        【4. 关系动力学】（100-150字）
        - 权力平衡状态（谁更主动/依赖关系如何）
        - 期待差异（对关系的理解和期待有何不同）
        - 亲密度vs独立性的矛盾体现
        
        【5. 猫咪哲学类比】（100-150字）
        - 用猫咪的行为习惯或生活哲学来映射这段关系
        - 既幽默又一针见血的insight
        - 提供猫式智慧建议
        
        要求：
        - 语言风格：专业心理分析 + 温暖共情 + 适度幽默
        - 必须自然融入这些关键词：安全感、边界、表达、期待、需求、模式
        - 每个层次要有明确的小标题标注
        - 总字数严格控制在500-800字",
      
      "responsibility": {
        "partyA": 60,
        "partyB": 40
      },
      
      "decree": "《猫猫法典》条款，正式但搞笑，例如：'依据《猫猫法典》第XX条...'",
      
      "reparations": [
        "3-5个超具体的行动方案",
        "格式：【谁】在【什么时候】做【什么具体行动】",
        "要可执行、可衡量、有时间限制"
      ]
    }
    
    CRITICAL REQUIREMENTS:
    1. 输出纯JSON，不要markdown代码块标记
    2. 全中文输出
    3. responsibility必须动态分配（可以是90-10, 70-30, 50-50等，根据实际情况）
    4. analysis字段必须严格遵循5层结构，每层有明确标题
    5. analysis总字数必须在500-800字之间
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
          { role: "system", content: "You are Judge Cat (猫猫法官), an AI specialized in resolving couple disputes with humor and wisdom. You MUST respond ONLY with valid JSON in Chinese. Never use markdown code blocks. Be constructive, empathetic, and slightly playful." },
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

// 独立的陪审团API调用
export const getJuryOpinions = async (caseData, verdict) => {

  const prompt = `
    你是陪审团协调员，负责收集四位性格迥异的陪审员对案件的独立意见。
    
    【案件背景】
    甲方 (${caseData.partyA.name}):
    - 事实: ${caseData.partyA.facts}
    - 感受: ${caseData.partyA.feelings}
    
    乙方 (${caseData.partyB.name}):
    - 事实: ${caseData.partyB.facts}
    - 感受: ${caseData.partyB.feelings}
    
    【法官判决】
    - 核心矛盾: ${verdict.realIssue}
    - 责任比例: 甲方${verdict.responsibility.partyA}% vs 乙方${verdict.responsibility.partyB}%
    
    【陪审员设定】请为以下四位陪审员生成独立意见：
    
    1. **阿黄 (Golden Retriever) - 和平派 + 男性共情视角**
       - 性格：忠诚、乐观、偏向调解和修复关系
       - 视角：从男性角度理解压力、责任感、表达困难
       - 倾向：谁更愿意妥协/谁更需要被理解，就支持谁
       - 口癖：必须包含"汪!"
       - 评论长度：30-50字
    
    2. **翠花 (Parrot) - 感性派 + 女性共情视角**
       - 性格：情感敏锐、八卦、关注感受被忽视的一方
       - 视角：从女性角度理解情感需求、被重视的渴望
       - 倾向：谁的感受被忽略/谁更委屈，就支持谁
       - 口癖：必须包含"嘎!"，喜欢重复案件中的尴尬关键词
       - 评论长度：30-50字
    
    3. **瓜子 (Hamster) - 理性派 + 中立视角**
       - 性格：务实、冷漠、只关心实际利益得失
       - 视角：中立分析，关注物质、时间、资源的分配
       - 倾向：谁的实际损失更大就支持谁，无关紧要就abstain
       - 口癖：必须包含"嚼嚼..."
       - 评论长度：30-50字
    
    4. **博士 (Owl) - 正义派 + 中立视角**
       - 性格：理性、学院派、关注公平和原则
       - 视角：逻辑分析，关注规则、公平、因果关系
       - 倾向：谁的行为更符合公平原则就支持谁
       - 口癖：必须包含"咕..."，喜欢用伪学术词汇
       - 评论长度：30-50字
    
    【输出格式】
    返回JSON数组，包含4个陪审员的意见：
    [
      {
        "id": "dog",
        "name": "阿黄 (和平使者)",
        "vote": "partyA 或 partyB 或 abstain",
        "comment": "符合角色设定的评论，包含口癖，30-50字",
        "perspective": "和平派+男性共情"
      },
      {
        "id": "parrot",
        "name": "翠花 (共情天后)",
        "vote": "partyA 或 partyB",
        "comment": "符合角色设定的评论，包含口癖和重复关键词，30-50字",
        "perspective": "感性派+女性共情"
      },
      {
        "id": "hamster",
        "name": "瓜子 (理性判官)",
        "vote": "partyA 或 partyB 或 abstain",
        "comment": "符合角色设定的评论，包含口癖，30-50字",
        "perspective": "理性派+中立"
      },
      {
        "id": "owl",
        "name": "博士 (公正学者)",
        "vote": "partyA 或 partyB",
        "comment": "符合角色设定的评论，包含口癖和学术词汇，30-50字",
        "perspective": "正义派+中立"
      }
    ]
    
    CRITICAL REQUIREMENTS:
    1. 输出纯JSON数组，不要markdown代码块
    2. 全中文
    3. 每个陪审员的vote和comment必须体现其独特的情感维度和性别视角
    4. 陪审员意见可以和法官判决不一致，甚至互相冲突
    5. 必须包含各自的口癖
    6. 每个comment严格控制在30-50字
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
          { role: "system", content: "You are a jury coordinator collecting diverse opinions from four animal jurors. You MUST respond ONLY with a valid JSON array in Chinese. Never use markdown code blocks." },
          { role: "user", content: prompt }
        ],
        temperature: 0.8 // 稍高的温度以获得更多样化的意见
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
