const log = require("../ui/dropDownMenu");

test("output hello + s = hellos", function() { 
    expect(log("hello")).toBe("hellos");
})


