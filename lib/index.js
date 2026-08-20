import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "换粮过渡";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "food_transition",
    description: "换粮过渡：按参数返回明确建议。",
    parameters: {"days":{"type":"number","description":"换粮周期天数，默认7"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const days = Number(a.days || 7);
  const pct = [25, 50, 75, 100];
  return { output: { transition_days: days, schedule: pct.map((p, i) => "第" + (i + 1) + "天：" + (days === 7 ? [20, 40, 60, 80, 100][i] || 100 : p) + "%新粮"), note: "换粮原则：7天渐进（新粮20%→40%→60%→80%→100%），突然换粮易腹泻。肠胃敏感者延长至10-14天。" } };
})(args),
  }));
}

export { apply, inject, name };
