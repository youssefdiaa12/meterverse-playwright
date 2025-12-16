
Feature: Login
  As a user
  I want to log into MeterVerse
  So that I can access my dashboard

  Scenario Outline: Successful login on <browser>
    Given I open the "<browser>" browser
    And I navigate to "https://deploy-server.iskraemeco.com.eg:4400/"
    When I enter username "superadmin@iskra.com" and password "P@ss1234"
    And I click the "Login" button
    Then I should see text dashboard on the URL

  Examples:
    | browser  |
    | chromium |
    # | firefox  |
    # | webkit   |
