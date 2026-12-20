export class Singer {
  public id?: number;
  public stageName: string;
  public realName?: string;
  public dateOfBirth?: any;
  public description?: string;
  public avatarSinger?: string;

  constructor(stageName: string, realName: string, dateOfBirth: any, description: string, avatarSinger: string) {
    this.stageName = stageName;
    this.realName = realName;
    this.dateOfBirth = dateOfBirth;
    this.description = description;
    this.avatarSinger = avatarSinger;
  }
}
