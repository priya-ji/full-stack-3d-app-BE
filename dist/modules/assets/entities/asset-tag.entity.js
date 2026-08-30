"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetTag = void 0;
const typeorm_1 = require("typeorm");
const asset_entity_1 = require("./asset.entity");
const tag_entity_1 = require("../../tags/entities/tag.entity");
let AssetTag = class AssetTag {
};
exports.AssetTag = AssetTag;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], AssetTag.prototype, "assetId", void 0);
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], AssetTag.prototype, "tagId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => asset_entity_1.Asset, (asset) => asset.id, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'assetId' }),
    __metadata("design:type", asset_entity_1.Asset)
], AssetTag.prototype, "asset", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => tag_entity_1.Tag, (tag) => tag.id, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'tagId' }),
    __metadata("design:type", tag_entity_1.Tag)
], AssetTag.prototype, "tag", void 0);
exports.AssetTag = AssetTag = __decorate([
    (0, typeorm_1.Entity)('asset_tags')
], AssetTag);
//# sourceMappingURL=asset-tag.entity.js.map