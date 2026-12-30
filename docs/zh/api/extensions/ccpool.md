# 对象池 CCPool

源码目录：`src/extensions/ccpool/` · 类 1 · 函数 0 · 常量/变量 0

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.pool](#ccpool) | `—` | — |

## `cc.pool`

> 定义于 `src/extensions/ccpool/CCPool.js`

**方法**

| 签名 | 说明 |
| --- | --- |
| drainAllPools() → `any` | 删除池中的所有对象并重置池 |
| getFromPool(objClass/*: `any`, args*/: `any`) → `*` | 从池中获取 obj |
| hasObject(objClass: `any`) → `boolean` | 检查该类型的obj是否已在池中 |
| putInPool(obj: `any`) → `any` | 将 obj 放入池中 |
| removeObject(obj: `any`) → `any` | 如果要删除obj，则将其删除； |
