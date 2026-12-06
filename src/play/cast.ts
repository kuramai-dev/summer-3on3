// 出演者（動きと見た目の組）
import * as THREE from 'three';
import { Actor } from '../anim/actor';
import { FigureModel, Look } from '../figure/model';
import { Pose } from '../figure/rig';

export interface Member {
  actor: Actor;
  model: FigureModel;
  pose: Pose;
}

export class Cast {
  readonly group = new THREE.Group();
  readonly members: Member[] = [];
  readonly byName = new Map<string, Member>();

  add(actor: Actor, look: Look) {
    const model = new FigureModel(look, actor.scale);
    const m: Member = { actor, model, pose: new Pose() };
    this.members.push(m);
    this.byName.set(actor.name, m);
    this.group.add(model.group);
    return m;
  }

  precompute(t0: number, t1: number, filter: (name: string) => boolean = () => true) {
    for (const m of this.members) if (filter(m.actor.name)) m.actor.precompute(t0, t1);
  }

  update(t: number) {
    for (const m of this.members) {
      m.actor.solve(t, m.pose);
      m.model.apply(m.pose);
    }
  }
}
