/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Favorite Club - The club the League Table and My Club widgets follow. */
  "club": "all" | "2" | "37" | "9" | "33" | "7" | "5" | "26" | "158" | "30" | "1" | "159" | "90" | "13" | "6" | "15" | "44" | "14" | "16"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `table` command */
  export type Table = ExtensionPreferences & {}
  /** Preferences accessible in the `result` command */
  export type Result = ExtensionPreferences & {}
  /** Preferences accessible in the `club` command */
  export type Club = ExtensionPreferences & {}
}

declare namespace Preferences {
  namespace Widgets {
    export type NextMatch = ExtensionPreferences & {
  /** Club - The club whose next match the widget shows, or All Clubs for the next match of the league. */
  "club": "all" | "2" | "37" | "9" | "33" | "7" | "5" | "26" | "158" | "30" | "1" | "159" | "90" | "13" | "6" | "15" | "44" | "14" | "16"
}
    export type LeagueTable = ExtensionPreferences & {}
    export type GameWeek = ExtensionPreferences & {}
    export type MyClub = ExtensionPreferences & {}
  }
}

declare namespace Arguments {
  /** Arguments passed to the `table` command */
  export type Table = {}
  /** Arguments passed to the `result` command */
  export type Result = {}
  /** Arguments passed to the `club` command */
  export type Club = {}
}

