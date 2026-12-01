function MenuItem({ name, price, description }) {
  return (
    <div className="menu-item">
      <div className="menu-item-row">
        <span className="menu-item-name">{name}</span>
        <span className="menu-item-dots" aria-hidden="true" />
        <span className="menu-item-price">{price}</span>
      </div>
      <p className="cocktail-description">{description}</p>
    </div>
  );
}

function Cocktails() {
  return (
    <div className="menus-page-background">
      <header className="menu-hero">
        <p className="menu-eyebrow">THE VEIL</p>
        <h1 className="menu-heading">Menus</h1>
        <p className="menu-intro">
          Signature pours, timeless classics, and small plates for the evening
          ahead.
        </p>
        <div className="menu-ornament" aria-hidden="true" />
      </header>

      <section className="menu-featured" aria-label="Featured cocktails">
        <figure className="menu-featured-item">
          <img
            src="/images/cocktail-blue-veil.jpg"
            alt="The Blue Veil cocktail in a coupe glass"
          />
          <figcaption>
            <span className="menu-featured-name">The Blue Veil</span>
            <span className="menu-featured-label">Signature</span>
          </figcaption>
        </figure>

        <figure className="menu-featured-item">
          <img
            src="/images/cocktail-espresso-martini.jpg"
            alt="Espresso Martini cocktail with coffee bean garnish"
          />
          <figcaption>
            <span className="menu-featured-name">Espresso Martini</span>
            <span className="menu-featured-label">Classic</span>
          </figcaption>
        </figure>
      </section>

      <div className="cocktail-card">
        <div className="menu-column">
          <div className="menu-category-card">
            <h5>SIGNATURE COCKTAILS</h5>
            <p className="category-description">
              Original creations, unexpected flavours, and cocktails worth
              discovering.
            </p>

            <div className="cocktail">
              <h4>Beyond the Veil</h4>
              <MenuItem
                name="The Blue Veil"
                price="£12.00"
                description="Gin, blue curaçao, fresh lemon, and a delicate citrus finish."
              />
              <MenuItem
                name="Velvet Shadow"
                price="£12.00"
                description="Vodka, blackberry, vanilla, and a hint of citrus."
              />
              <MenuItem
                name="Golden Hour"
                price="£12.00"
                description="Gin, elderflower, fresh lemon, and sparkling wine."
              />
              <MenuItem
                name="Whispered Truth"
                price="£12.00"
                description="Dark rum, passionfruit, lime, and vanilla."
              />
            </div>
          </div>

          <div className="menu-category-card">
            <h5>ALCOHOL-FREE COCKTAILS</h5>
            <p className="category-description">
              Intriguing alcohol-free creations, full of flavour and character.
            </p>

            <div className="cocktail">
              <h4>The Unseen</h4>
              <MenuItem
                name="Moonlit Garden"
                price="£12.00"
                description="Cucumber, mint, lime, and sparkling water."
              />
              <MenuItem
                name="Velvet Eclipse"
                price="£12.00"
                description="Blackberry, vanilla, lemon, and a light fizz."
              />
              <MenuItem
                name="Citrus Reverie"
                price="£12.00"
                description="Blood orange, grapefruit, and rosemary."
              />
              <MenuItem
                name="The Blue Hour"
                price="£12.00"
                description="Blue citrus, lemon, and a delicate floral finish."
              />
            </div>
          </div>
        </div>

        <div className="menu-column">
          <div className="menu-category-card">
            <h5>CLASSIC COCKTAILS</h5>
            <p className="category-description">
              Timeless favourites, expertly crafted and always in good company.
            </p>
            <div className="cocktail">
              <h4>Eternal After Dark</h4>
              <MenuItem
                name="Espresso Martini"
                price="£12.00"
                description="Vodka, coffee liqueur, and freshly brewed espresso."
              />
              <MenuItem
                name="Old Fashioned"
                price="£12.00"
                description="Bourbon, bitters, and a touch of sugar."
              />
              <MenuItem
                name="Negroni"
                price="£12.00"
                description="Gin, vermouth, and bitter aperitif."
              />
              <MenuItem
                name="Margarita"
                price="£12.00"
                description="Tequila, orange liqueur, and fresh lime."
              />
              <MenuItem
                name="French 75"
                price="£12.00"
                description="Gin, lemon, sugar, and sparkling wine."
              />
            </div>
          </div>

          <div className="menu-category-card">
            <h5>WINE, CHAMPAGNE, BEER & SPIRITS</h5>
            <p className="category-description">
              A considered selection of fine pours, sparkling moments, and
              familiar favourites.
            </p>

            <div className="cocktail">
              <h4>Midnight Spirits</h4>

              <div className="drink-group">
                <h5 className="drink-group-heading">Champagne & Wine</h5>
                <MenuItem
                  name="Moët & Chandon Impérial Brut"
                  price="£18 / £95"
                  description="Bright citrus, green apple, and elegant bubbles. Glass / bottle."
                />
                <MenuItem
                  name="Prosecco"
                  price="£12 / £42"
                  description="Light, lively bubbles with fresh apple and pear."
                />
                <MenuItem
                  name="Sauvignon Blanc"
                  price="£12 / £42"
                  description="Crisp white wine with citrus and fresh herb notes. Glass / bottle."
                />
                <MenuItem
                  name="Pinot Grigio"
                  price="£11 / £39"
                  description="Light and refreshing, with green apple and pear. Glass / bottle."
                />
                <MenuItem
                  name="Merlot"
                  price="£12 / £42"
                  description="Soft plum, gentle spice, and a smooth finish."
                />
                <MenuItem
                  name="Whispering Angel Rosé"
                  price="£16 / £58"
                  description="Delicate red berries with a crisp finish."
                />
              </div>

              <div className="drink-group">
                <h5 className="drink-group-heading">Beer & Cider</h5>
                <MenuItem
                  name="Guinness Draught"
                  price="£6.50"
                  description="Dark, smooth stout with a roasted finish."
                />
                <MenuItem
                  name="Peroni Nastro Azzurro"
                  price="£6"
                  description="Crisp Italian lager with a clean finish."
                />
                <MenuItem
                  name="Magners Original Cider"
                  price="£6"
                  description="Refreshing apple cider with a fruity finish."
                />
              </div>

              <div className="drink-group">
                <h5 className="drink-group-heading">Spirits · 25ml</h5>
                <MenuItem
                  name="Hendrick’s Gin"
                  price="£6"
                  description="Floral notes of cucumber and rose."
                />
                <MenuItem
                  name="Jameson Irish Whiskey"
                  price="£5.50"
                  description="Smooth with gentle spice and vanilla."
                />
                <MenuItem
                  name="Woodford Reserve Bourbon"
                  price="£6.50"
                  description="Caramel, oak, and warming spice."
                />
                <MenuItem
                  name="Havana Club 7 Años Rum"
                  price="£6"
                  description="Rich caramel, warm spice, and oak."
                />
                <MenuItem
                  name="Grey Goose Vodka"
                  price="£6.50"
                  description="Soft, refined, and exceptionally smooth."
                />
                <MenuItem
                  name="Patrón Silver Tequila"
                  price="£7"
                  description="Bright agave character with a clean finish."
                />
              </div>
            </div>
          </div>

          <div className="food-menu-card">
            <h5>SMALL PLATES & SHARING BOARDS</h5>
            <p className="category-description">
              Thoughtful bites and sharing boards, made for good company.
            </p>
            <div className="cocktail">
              <h4>After The Hour</h4>
              <MenuItem
                name="The Veil Board"
                price="£22"
                description="A selection of cheeses, cured meats, olives, and accompaniments."
              />
              <MenuItem
                name="Marinated Olives"
                price="£6"
                description="Mixed olives with herbs and citrus."
              />
              <MenuItem
                name="Truffle Parmesan Fries"
                price="£8"
                description="Crisp fries with parmesan and truffle seasoning."
              />
              <MenuItem
                name="Whipped Feta & Flatbread"
                price="£9"
                description="Creamy whipped feta, herbs, and warm flatbread."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cocktails;
