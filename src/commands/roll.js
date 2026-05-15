const { SlashCommandBuilder } = require("discord.js");

const RollMode = {
  Normal: "normal",
  Advantage: "advantage",
  Disadvantage: "disadvantage"
};

function parseDiceExpression(expression) {
  const match = expression.match(/^(\d*)d(\d+)([+-]\d+)?$/i);

  if (!match) {
    return null;
  }

  const count = Number(match[1] || 1);
  const sides = Number(match[2]);
  const modifier = Number(match[3] || 0);

  if (count < 1 || count > 100 || sides < 2 || sides > 1000) {
    return null;
  }

  return { count, sides, modifier };
}

function rollOnce({ count, sides, modifier }) {
  const rolls = Array.from(
    { length: count },
    () => Math.floor(Math.random() * sides) + 1
  );

  const total = rolls.reduce((a, b) => a + b, 0) + modifier;

  return { rolls, modifier, total };
}

function rollDice(expression, mode = RollMode.Normal) {
  const dice = parseDiceExpression(expression);

  if (!dice) {
    return null;
  }

  if (mode === RollMode.Advantage || mode === RollMode.Disadvantage) {
    const first = rollOnce(dice);
    const second = rollOnce(dice);
    const selected =
      mode === RollMode.Advantage
        ? (first.total >= second.total ? first : second)
        : (first.total <= second.total ? first : second);

    return {
      mode,
      attempts: [first, second],
      selected
    };
  }

  const selected = rollOnce(dice);

  return {
    mode: RollMode.Normal,
    attempts: [selected],
    selected
  };
}

function formatRoll(result) {
  return `[${result.rolls.join(", ")}]` +
    `${result.modifier ? ` (${result.modifier})` : ""}` +
    ` = **${result.total}**`;
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("roll")
    .setDescription("Бросить кубы, например 1d20+5")
    .addStringOption(option =>
      option
        .setName("dice")
        .setDescription("Формат: 1d20, 2d6+3, 4d8-1")
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName("mode")
        .setDescription("Режим броска")
        .setRequired(false)
        .addChoices(
          { name: "Обычный", value: RollMode.Normal },
          { name: "Преимущество", value: RollMode.Advantage },
          { name: "Помеха", value: RollMode.Disadvantage }
        )
    ),

  async execute(interaction) {
    const dice = interaction.options.getString("dice");
    const mode = interaction.options.getString("mode") || RollMode.Normal;
    const result = rollDice(dice, mode);

    if (!result) {
      await interaction.reply("Неверный формат. Пример: `/roll dice:1d20+5`");
      return;
    }

    if (result.mode === RollMode.Normal) {
      await interaction.reply(`🎲 **${dice}** → ${formatRoll(result.selected)}`);
      return;
    }

    const modeName = result.mode === RollMode.Advantage ? "преимущество" : "помеха";

    await interaction.reply(
      `🎲 **${dice}** (${modeName})\n` +
      `1) ${formatRoll(result.attempts[0])}\n` +
      `2) ${formatRoll(result.attempts[1])}\n` +
      `Выбрано: ${formatRoll(result.selected)}`
    );
  }
};
