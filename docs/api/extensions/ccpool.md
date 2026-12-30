# 对象池 CCPool

源码目录：`src/extensions/ccpool/` · 类 1 个 · 函数 0 个 · 常量/变量 0 个

## 类索引

| 类 | 继承自 | 说明 |
| --- | --- | --- |
| [cc.pool](#ccpool) | `—` | — |

## `cc.pool`

> 定义于 `src/extensions/ccpool/CCPool.js`


**方法**

| 签名 | 说明 |
| --- | --- |
| drainAllPools() → `any` | remove all objs in pool and reset the pool |
| getFromPool(objClass/*: `any`, args*/: `any`) → `*` | Get the obj from pool |
| hasObject(objClass: `any`) → `boolean` | Check if this kind of obj has already in pool |
| putInPool(obj: `any`) → `any` | Put the obj in pool |
| removeObject(obj: `any`) → `any` | Remove the obj if you want to delete it; |
