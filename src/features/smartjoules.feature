Feature: smart Joules login and get api url

@TC11 @feature
Scenario: Successful login with credentials and capture login api url
  Given I open the smart joules login page
  When I enter valid credentials
  And I should navigate to Smart Joules dashboard page
  Then I log the login API URL in the console