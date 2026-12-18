# Element Plus 定制版维护

本仓库只维护 Element Plus 的 Slider 定制。长期开发分支为 `custom-main`，首次推送后在 GitHub
将其设为默认分支。业务项目始终使用包名 `element-plus`，不需要 npm alias 或额外的 Nuxt 配置。

## 版本约定

版本格式为 `<上游版本>-webfanzc.<定制修订号>`：

- `2.13.7-webfanzc.1`：基于上游 2.13.7 的第一个定制版本。
- `2.13.7-webfanzc.2`：上游版本不变，只增加定制修复。
- `2.13.8-webfanzc.1`：同步上游 2.13.8 后的第一个定制版本。

不要重复使用已经存在的源码或 dist tag，也不要重复发布已经存在的 npm 版本。
不再为每个上游版本创建长期分支。

## 发布产物

源码 tag 和发布产物分离：

- 源码 tag `v2.13.7-webfanzc.3` 触发 CI。
- CI 自动创建业务项目使用的 GitHub dist tag `v2.13.7-dist.3`。
- CI 同时把 `@webfanzc/element-plus` 发布到 npm，使用 `webfanzc` npm dist-tag。
- GitHub dist tag 只包含构建后的原包名 npm 包内容，依赖中的 `catalog:` 已转换为真实版本。

GitHub dist tag 不匹配源码 workflow 的触发规则，不会再次触发发布。

## 一次性配置

在 GitHub 仓库的 Actions secrets 中配置 `NPM_TOKEN`。该 token 对应的 npm 账号必须有权发布
`@webfanzc/element-plus`。业务项目使用下面的 GitHub dist tag 不需要 token。

## 同步上游

只同步上游稳定版本 tag，不同步 `dev` 上尚未发布的提交：

```bash
git switch custom-main
pnpm fork:sync 2.13.8
```

脚本会检查分支和工作区、合并上游 tag，并运行 Slider 测试与完整构建。冲突或检查失败时先修复，
不要跳过检查直接发布。

## 发布

```bash
git push origin custom-main
git tag v2.13.8-webfanzc.1
git push origin v2.13.8-webfanzc.1
```

tag 会触发 `.github/workflows/fork-publish.yml`。workflow 再次运行 Slider 测试、构建主包，
使用 `pnpm pack` 转换 catalog，最后自动推送对应的 dist tag。

本地只验证发布产物时执行：

```bash
export TAG_VERSION=v2.13.8-webfanzc.1
pnpm fork:build
DIST_TAG=v2.13.8-dist.1 bash scripts/fork-dist-tag.sh
```

## 业务项目使用

`echobit-guide` 在 `pnpm-workspace.yaml` 的 frontend catalog 中配置：

```yaml
element-plus: github:webfanzc/element-plus#v2.13.8-dist.1
```

其他项目可以直接在 `package.json` 中配置：

```json
{
  "element-plus": "github:webfanzc/element-plus#v2.13.8-dist.1"
}
```

现有组件、样式、Nuxt 模块和导入均无需修改。升级业务项目时只改 dist tag，然后执行
`pnpm install` 更新 lockfile。npm 版本会同步发布，但业务项目仍使用上述 GitHub dist tag，
避免 scoped npm alias 引入额外的 Nuxt 样式 transpile 配置。
