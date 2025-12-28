import { prop, getModelForClass, Ref } from '@typegoose/typegoose';
import { User } from './User';

export class Campaign {
  @prop({ required: true })
  public name!: string;

  @prop({ required: true, ref: () => User })
  public user!: Ref<User>;
}

export const CampaignModel = getModelForClass(Campaign);

