/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Location {
  id: string;
  city: string;
  state: string;
  address: string;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  } | string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  size: string;
  calories: number;
  price: number;
}
