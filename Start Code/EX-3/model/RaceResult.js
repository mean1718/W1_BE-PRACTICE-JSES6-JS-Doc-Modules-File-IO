import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {
  // TODO
  
   /**
   * Participant ID
   * @type {string}
   */
  participantId;

  /**
   * Sport type
   * @type {string}
   */
  sport;

  /**
   * Race duration
   * @type {Duration}
   */
  duration;

  /**
   * Creates a RaceResult object.
   * @param {string} participantId - The participant ID
   * @param {string} sport - The sport type
   * @param {Duration} duration - The race duration
   */
  constructor(participantId, sport, duration) {
    this.participantId = participantId;
    this.sport = sport;
    this.duration = duration;
  }
}
