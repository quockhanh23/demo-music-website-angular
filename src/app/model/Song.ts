export class Song {
  public id?: number;
  public nameSong: string;
  public avatarSong?: string;
  public mp3Url: string;
  public idCategory: number;
  public idSinger?: number;
  public idAlbum?: number;
  /** Read-only, maintained by the backend like/unlike endpoints. */
  public likeCount?: number;
  /** Read-only, set by the backend. */
  public createdAt?: string;

  constructor(nameSong: string, avatarSong: string, mp3Url: string, idCategory: number, idSinger?: number) {
    this.nameSong = nameSong;
    this.avatarSong = avatarSong;
    this.mp3Url = mp3Url;
    this.idCategory = idCategory;
    this.idSinger = idSinger;
  }
}
