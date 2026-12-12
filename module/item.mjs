import { SYSTEM_ID } from "./config.mjs";

/** Core's generic default image, swapped for the system's type icon. */
const CORE_DEFAULT = "icons/svg/item-bag.svg";

export class BDNDItem extends Item {
  /** New items get the bdnd icon for their type. */
  static getDefaultArtwork(data) {
    return { img: BDNDItem.typeIcon(data.type) };
  }

  static typeIcon(type) {
    return `systems/${SYSTEM_ID}/assets/icons/${type}.svg`;
  }

  /**
   * Give items that still have core's default bag image the type icon.
   * Only touches the bag image, so any picture someone chose is left alone.
   */
  static async refreshDefaultIcons() {
    if ( !game.user.isActiveGM ) return;
    const swap = items => items.filter(i => i.img === CORE_DEFAULT)
      .map(i => ({ _id: i.id, img: BDNDItem.typeIcon(i.type) }));
    const world = swap(game.items);
    if ( world.length ) await Item.updateDocuments(world);
    for ( const actor of game.actors ) {
      const owned = swap(actor.items);
      if ( owned.length ) await actor.updateEmbeddedDocuments("Item", owned);
    }
  }
}
