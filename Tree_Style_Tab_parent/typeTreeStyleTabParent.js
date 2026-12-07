// https://github.com/Infocatcher/Handy_Clicks_scripts/tree/master/Tree_Style_Tab_parent
// Custom type for Handy Clicks extension
// Detects parent tabs from Tree Style Tab extension
// (c) Infocatcher 2019-2026
// version 0.2.0 - 2026-07-24

return "TreeStyleTabService" in window
	&& (item = this.hc.getTab(item))
	&& TreeStyleTabService.hasChildTabs(item)
	&& (!("initCustomType" in this.hc) || this.hc.initCustomType({ // Handy Clicks 0.2.0b1+
		getText: function(item, event) {
			return [item].concat(TreeStyleTabService.getDescendantTabs(item)).map(function(tab) {
				return this.getTabText(tab);
			}, this);
		},
		getURI: function(item, event) {
			return [item].concat(TreeStyleTabService.getDescendantTabs(item)).map(function(tab) {
				return this.getTabURI(tab);
			}, this);
		}
	}))
	&& item
	|| null;