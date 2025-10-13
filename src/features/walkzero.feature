Feature: Walkzero login scenario

 @TC1
 Scenario: Successful login with correct credentials
   Given I open the walkzero login page
   When I enter valid username and password
   Then I should navigate to dashboard page

@TC2 @dev
Scenario: After Login verify name present in profile tab
   Given I login via API and set token in browser
   # When I enter valid username and password
   # Then I should navigate to dashboard page
   When I click on the profile tab
   Then I should see username displayed
   And I log the username in the console 

     