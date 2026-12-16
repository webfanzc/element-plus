# Element Plus 定制版维护

本仓库只维护 Element Plus 的 Slider 定制。长期开发分支为 `custom-main`，
npm 包名为 `@webfanzc/element-plus`。源码工作区保留上游包名，构建时只修改发布产物的包名。
首次推送后，在 GitHub 将 `custom-main` 设为默认分支。

## 版本约定

版本格式为 `<上游版本>-webfanzc.<定制修订号>`：

- `2.13.7-webfanzc.1`：基于上游 2.13.7 的第一个定制版本。
- `2.13.7-webfanzc.2`：上游版本不变，只增加定制修复。
- `2.13.8-webfanzc.1`：同步上游 2.13.8 后的第一个定制版本。

不要重复发布已经存在的 npm 版本，也不再为每个上游版本创建长期分支。

## 一次性配置

在 GitHub 仓库的 Actions secrets 中配置 `NPM_TOKEN`。该 token 对应的 npm 账号必须有权发布
`@webfanzc/element-plus`。业务项目安装 public scoped package 不需要 token。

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

tag 会触发 `.github/workflows/fork-publish.yml`。workflow 再次运行 Slider 测试，构建并发布主包，
不会发布上游的 eslint-config 或 metadata 包。
发布必须使用 `pnpm publish`，它会把依赖中的 `catalog:` 转换为真实版本；不要改用 `npm publish`。

本地只验证发布产物时执行：

```bash
TAG_VERSION=v2.13.8-webfanzc.1 pnpm fork:build
cd dist/element-plus
pnpm pack
```

## 业务项目使用

`echobit-guide` 在 `pnpm-workspace.yaml` 的 frontend catalog 中配置：

```yaml
element-plus: npm:@webfanzc/element-plus@2.13.8-webfanzc.1
```

其他项目可以直接在 `package.json` 中配置：

```json
{
  "element-plus": "npm:@webfanzc/element-plus@2.13.8-webfanzc.1"
}
```

npm alias 会让包仍安装为 `node_modules/element-plus`，现有组件、样式和 Nuxt 导入无需修改。
升级业务项目时只改版本号，然后执行 `pnpm install` 更新 lockfile。
