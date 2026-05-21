# Markdown 能力

VitePress 在标准 Markdown 之上提供了大量扩展语法。

## 代码块高亮

支持按行号高亮（`{2,4-5}`），以及行内 `// [!code highlight]` 注释：

```ts{2,4-5}
function greet(name: string): string {
  const prefix = 'Hello' // [!code highlight]
  return `${prefix}, ${name}!`
}

console.log(greet('VitePress'))
```

## 代码组

::: code-group

```bash [pnpm]
pnpm add vitepress
```

```bash [npm]
npm install vitepress
```

```bash [yarn]
yarn add vitepress
```

:::

## 自定义容器

::: tip 提示
这是一条提示信息。
:::

::: warning 注意
这是一条警告信息。
:::

::: danger 危险
这是一条危险信息。
:::

::: details 点击展开
这是默认折叠的内容。
:::

## GitHub 风格 Alert

> [!NOTE]
> 需要用户留意的信息。

> [!TIP]
> 帮助用户更顺利完成任务的建议。

> [!IMPORTANT]
> 对达成目标至关重要的信息。

## 表格与 Emoji

| 框架 | 语言 | 构建工具 |
| --- | --- | --- |
| VitePress | Vue | Vite |
| Rspress | React | Rspack |

VitePress 同样支持 emoji :tada: :rocket:
