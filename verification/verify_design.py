from playwright.sync_api import sync_playwright
import sys

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        print("Navigating to http://localhost:5173")
        try:
            page.goto("http://localhost:5173", timeout=30000)

            # Wait for the page to load completely (networkidle helps ensure everything is fetched)
            page.wait_for_load_state("networkidle")

            # Check if the title is correct
            title = page.title()
            print(f"Page title: {title}")

            # Wait a bit more for fonts and images just in case
            page.wait_for_timeout(2000)

            # Take a full page screenshot
            screenshot_path = "verification/screenshot.png"
            page.screenshot(path=screenshot_path, full_page=True)
            print(f"Screenshot saved to {screenshot_path}")

        except Exception as e:
            print(f"Error: {e}")
            sys.exit(1)
        finally:
            browser.close()

if __name__ == "__main__":
    run()
