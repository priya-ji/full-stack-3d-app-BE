import {
  Entity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Asset } from './asset.entity';
import { Tag } from '../../tags/entities/tag.entity';

@Entity('asset_tags')
export class AssetTag {
  @PrimaryColumn('uuid')
  assetId: string;

  @PrimaryColumn('uuid')
  tagId: string;

  @ManyToOne(() => Asset, (asset) => asset.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'assetId' })
  asset: Asset;

  @ManyToOne(() => Tag, (tag) => tag.id, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tagId' })
  tag: Tag;
}
