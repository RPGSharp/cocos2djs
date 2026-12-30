# Object Pool

Source: `src/extensions/ccpool/` · classes 1 · functions 0 · constants / vars 0

## Class Index

| Class | Extends | Description |
| --- | --- | --- |
| [cc.pool](#ccpool) | `—` | — |

## `cc.pool`

> Defined in `src/extensions/ccpool/CCPool.js`

**Methods**

| Signature | Description |
| --- | --- |
| drainAllPools() → `any` | remove all objs in pool and reset the pool |
| getFromPool(objClass/*: `any`, args*/: `any`) → `*` | Get the obj from pool |
| hasObject(objClass: `any`) → `boolean` | Check if this kind of obj has already in pool |
| putInPool(obj: `any`) → `any` | Put the obj in pool |
| removeObject(obj: `any`) → `any` | Remove the obj if you want to delete it; |
