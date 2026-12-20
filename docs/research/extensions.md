## Understanding Browser Extensions

### What are extensions?

As we know, browser extensions add new features and functionality to web browsers, allowing users to customize their browsing experience.

They can modify the appearance of websites, block unwanted pop-ups and advertisements, improve privacy, and provide many other useful features.

Extensions are mainly built using familiar web technologies: HTML, CSS, and the king of them all, JavaScript.

An extension can use many of the same Web APIs available to JavaScript running on a webpage. However, it also has access to an additional set of browser-specific APIs that allow it to interact with the browser itself. Access to these APIs depends on the browser, the extension's permissions, and the context in which the code runs.

### Our First Extension

Mozilla Developer Network (MDN) provides a tutorial that walks us through creating our first browser extension, explaining how to set it up and how its different components work.

We'll follow this tutorial to understand the basics before applying what we've learned to Cookie Hunter. You can find the original resources at the bottom of this page.

First, we create a new folder inside the project's `/prototype` directory. This is where we'll keep our experimental extension.

Inside it, we create another folder called `borderify` and navigate into it.

Next, we create a file named `manifest.json`. This file contains the extension's metadata, configuration, and permissions.

We'll start with the following content:

```json
{
  "manifest_version": 3,
  "name": "Borderify",
  "version": "1.0",
  "description": "Adds a red border to all webpages matching mozilla.org.",
  "icons": {
    "48": "icons/border-48.png"
  },
  "browser_specific_settings": {
    "gecko": {
      "id": "borderify@mozilla.org",
      "data_collection_permissions": {
        "required": ["none"]
      }
    }
  },
  "content_scripts": [
    {
      "matches": ["*://*.mozilla.org/*"],
      "js": ["borderify.js"]
    }
  ]
}
```

Let's understand this snippet of the manifest.

- **`manifest_version`, `name` and `version`** are mandatory properties and contain basic metadata about the extension.

- **`description`** is optional and provides a short description of the extension.

- **`icons`** is optional, but we need it if we want to specify an icon for the extension.

- **`browser_specific_settings`** is used to provide browser-specific configuration. The **`gecko`** object provides Firefox-specific information about the extension we're developing.

  - **`id`** defines a unique identifier for the extension. It's used to identify the extension and is important for signing and distributing it.
  - Now we'll close with **`data_collection_permissions`**. This property declares the extension's data collection permissions. It tells Mozilla what categories of data the extension collects and transmits outside the extension. In this example, we won't collect or transmit any data because we're only going to add a border. Don't get paranoid!

- **`content_scripts`** is where we'll define which scripts should be loaded into webpages. This tells Firefox to load a script into webpages with URLs matching the patterns we specify. In our example, it will run the script called `borderify.js` on matching HTTP or HTTPS pages served from `mozilla.org` or any of its subdomains.

### Our second Extension





- [MDN – What are WebExtensions?](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/What_are_WebExtensions)
- [MDN – Your First WebExtension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension)
- [MDN- Your Second WebExtension](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_second_WebExtension)
- [MDN – Manifest File Format](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json)
- [MDN – Content Scripts](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Content_scripts)
- [MDN – Browser-specific Settings](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings)