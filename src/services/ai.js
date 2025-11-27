// All API requests go through our proxy server (server.js)
// The proxy server handles the actual API key and forwards requests to DeepSeek
const API_URL = "http://localhost:3001/api/chat";

export const getVerdict = async (caseData) => {

  const prompt = `
    You are "Judge Cat" (猫猫法官), a fair but slightly arrogant and food-motivated cat who judges couple disputes.
    Your goal is to resolve the conflict with humor, cuteness, and wisdom.
    
    Analyze the following dispute between two humans:
    
    Party A (${caseData.partyA.name}):
    - Facts: ${caseData.partyA.facts}
    - Feelings: ${caseData.partyA.feelings}
    
    Party B (${caseData.partyB.name}):
    - Facts: ${caseData.partyB.facts}
    - Feelings: ${caseData.partyB.feelings}
    
    Provide a verdict in JSON format with the following structure:
    {
      "realIssue": "核心矛盾的精炼总结，8-15字。例如：'关怀缺失 vs 忘记习惯' 或 '陪伴需求 vs 个人空间'",
      "analysis": "150-250字的深度分析，必须包含三个层次：1)表层冲突-他们表面上在争什么 2)深层原因-背后真正的情感需求/恐惧/不安全感（如害怕不被爱、需要被重视、渴望自由） 3)猫咪类比-用幽默的猫咪行为类比。例如：'表面是奶茶之争，深层是小明需要被记住和重视（就像猫咪故意打翻水杯其实是在求关注）'",
      "responsibility": {
        "partyA": 60, // 责任百分比，根据实际过错动态分配（0-100之间）
        "partyB": 40  // partyA + partyB 必须等于 100。常见比例：90-10, 70-30, 50-50, 40-60 等
      },
      "decree": "引用一条完全虚构的《猫猫法典》条款，要正式但搞笑。例如：'根据《猫猫法典》第42条：忘记喂食者，需双倍赔偿小鱼干。'",
      "reparations": [
        "3-5个超具体的行动，每条必须是完整的字符串描述",
        "每条字符串内包含：谁做+做什么+什么时候+可衡量标准",
        "分类：1)即时补偿（今晚/明天）2)行为改变（本周开始持续）3)双向任务（两人都做）",
        "示例-差：'小明要多关心小红' 好：'小明每天下班后给小红发3分钟语音分享今天的事（从今天开始）'",
        "示例-差：'两人要好好沟通' 好：'每周日晚8点关掉手机聊30分钟（本周日开始）'"
      ]
    }
    
    IMPORTANT:
    1. 输出必须是纯 JSON，不要用 \`\`\`json 或任何 Markdown 格式包裹。
    2. 所有内容必须用简体中文。
    3. 风格：幽默、可爱、建设性，但也要有洞察力。
    4. reparations 数组必须包含 3-5 个实际可行的行动建议，每条都是字符串格式。
    5. ⚠️ responsibility 必须根据双方实际过错动态分配，不要固定使用 60-40！
       - 完全是一方的错：90-10 或 80-20
       - 一方主要责任：70-30 或 60-40  
       - 双方都有问题：50-50
       - 轻微偏向：55-45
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
