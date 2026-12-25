var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PowerTablesPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

// src/i18n/en.ts
var EN = {
  "m.align_left": "Align left",
  "m.align_center": "Align center",
  "m.align_right": "Align right",
  "m.all": "All",
  "m.values": "Values",
  "m.formulas": "Formulas",
  "m.formats": "Formats",
  "m.transpose": "Transpose",
  "m.greater_than": "greater than",
  "m.less_than": "less than",
  "m.begins_with": "begins with",
  "m.ends_with": "ends with",
  "m.is_empty": "is empty",
  "m.is_not_empty": "is not empty",
  "m.and_0_more": " and {0} more",
  "m.power_tables": "Power Tables Enhanced",
  "m.open_panel": "Open panel",
  "m.toggle_floating_panel": "Toggle floating panel",
  "m.clear_colors_in_current_cell": "Clear colors in current cell",
  "m.clear_all_colors_in_current_table": "Clear all colors in current table",
  "m.fill_with_last_color": "Fill with last color",
  "m.fill_down": "Fill down",
  "m.fill_right": "Fill right",
  "m.filter_this_column": "Filter this column\u2026",
  "m.clear_all_filters_in_this_table": "Clear all filters in this table",
  "m.data_validation_column_list": "Data validation (column list)\u2026",
  "m.copy_cells": "Copy cells",
  "m.cut_cells": "Cut cells",
  "m.paste_cells": "Paste cells",
  "m.paste_special_values": "Paste special: values",
  "m.paste_special_formulas": "Paste special: formulas",
  "m.paste_special_formats": "Paste special: formats",
  "m.paste_special_transpose": "Paste special: transpose",
  "m.paste_into_a_single_cell": "Paste into a single cell",
  "m.color_text_with_last_color": "Color text with last color",
  "m.highlight_with_last_color": "Highlight with last color",
  "m.toggle_live_column_sum_in_current": "Toggle live column sum in current cell",
  "m.toggle_live_row_sum_in_current": "Toggle live row sum in current cell",
  "m.sort_table_by_current_column_ascending": "Sort table by current column (ascending)",
  "m.sort_table_by_current_column_descending": "Sort table by current column (descending)",
  "m.move_row_up": "Move row up",
  "m.move_row_down": "Move row down",
  "m.move_column_left": "Move column left",
  "m.move_column_right": "Move column right",
  "m.insert_row_above": "Insert row above",
  "m.insert_row_below": "Insert row below",
  "m.insert_column_left": "Insert column left",
  "m.insert_column_right": "Insert column right",
  "m.duplicate_row": "Duplicate row",
  "m.delete_row": "Delete row",
  "m.delete_column": "Delete column",
  "m.clear_cell_contents": "Clear cell contents",
  "m.import_csv_excel_data": "Import CSV / Excel data\u2026",
  "m.paste_data_from_the_clipboard_append": "Paste data from the clipboard (append rows)",
  "m.insert_totals_row": "Insert totals row",
  "m.prettify_table_align_pipes": "Prettify table (align pipes)",
  "m.auto_fit_column_widths": "Auto-fit column widths",
  "m.insert_demo_table": "Insert demo table",
  "m.power_tables_open_a_note_in": "Power Tables Enhanced: open a note in editing mode first.",
  "m.demo_table_inserted_the_fee_row": "Demo table inserted. The Fee row's formula comes alive on the first recalc.",
  "m.copy_table_as_csv": "Copy table as CSV",
  "m.edit_cell_value_formula": "Edit cell value / formula\u2026",
  "m.remove_duplicate_rows": "Remove duplicate rows\u2026",
  "m.transpose_table": "Transpose table",
  "m.text_to_columns": "Text to columns\u2026",
  "m.find_and_replace_in_table": "Find and replace in table\u2026",
  "m.summarize_table": "Summarize table\u2026",
  "m.conditional_color_rule": "Conditional color rule\u2026",
  "m.format_cells": "Format cells\u2026",
  "m.copy_debug_report_troubleshooting": "Copy debug report (troubleshooting)",
  "m.power_tables_watching_editors_for_12": "Power Tables Enhanced: watching editors for 12 seconds (click into a formatted table cell now)",
  "m.power_tables_debug_report_copied_to": "Power Tables Enhanced: debug report copied to clipboard. Paste it into a GitHub issue.",
  "m.select_the_whole_table": "Select the whole table",
  "m.select_0_1_or_drag_to": "Select {0} {1}, or drag to take more",
  "m.drag_to_fill_a_series_where": "Drag to fill: a series where the cells describe one, a copy where they do not",
  "m.filtered_0_click_to_change_it": "Filtered: {0}. Click to change it.",
  "m.filter_this_column_2": "Filter this column",
  "m.pick_a_value_for_this_cell": "Pick a value for this cell",
  "m.clear": "Clear",
  "m.power_tables_that_table_has_nothing": "Power Tables Enhanced: that table has nothing to transpose.",
  "m.transposed_0_row_1_formulas_were": "Transposed: {0} row{1}. Formulas were frozen to their values.",
  "m.0_duplicate_row_1_removed": "{0} duplicate row{1} removed.",
  "m.no_duplicate_rows_on_those_columns": "No duplicate rows on those columns.",
  "m.split_into_0_columns_1_cell": "Split into {0} columns; {1} cell{2} had something to split.",
  "m.power_tables_nothing_in_that_column": "Power Tables Enhanced: nothing in that column contains that separator.",
  "m.0_cell_1_changed": "{0} cell{1} changed.",
  "m.nothing_in_this_table_matched": "Nothing in this table matched.",
  "m.power_tables_a_summary_needs_a": "Power Tables Enhanced: a summary needs a table with at least two columns.",
  "m.power_tables_nothing_to_summarize_in": "Power Tables Enhanced: nothing to summarize in that table.",
  "m.summary_inserted_0_group_1": "Summary inserted: {0} group{1}.",
  "m.0_value_1_on_this_column": "{0} value{1} on this column's list.",
  "m.list_removed_from_this_column": "List removed from this column.",
  "m.power_tables_turn_autofilter_on_for": "Power Tables Enhanced: turn AutoFilter on for this table first (the panel's View menu, or Settings).",
  "m.0_column_filter_1_cleared": "{0} column filter{1} cleared.",
  "m.power_tables_no_filters_on_this": "Power Tables Enhanced: no filters on this table.",
  "m.sort_a_z": "Sort A\u2192Z",
  "m.sort_z_a": "Sort Z\u2192A",
  "m.filter_by_value": "Filter by value",
  "m.contains": "Contains",
  "m.begins_with_2": "Begins with",
  "m.ends_with_2": "Ends with",
  "m.equals": "Equals",
  "m.greater_than_2": "Greater than",
  "m.less_than_2": "Less than",
  "m.is_empty_2": "Is empty",
  "m.is_not_empty_2": "Is not empty",
  "m.value": "Value",
  "m.search_values": "Search values",
  "m.select_all": "(Select all)",
  "m.cancel": "Cancel",
  "m.edit_link": "Edit link\u2026",
  "m.paste_into_one_cell": "Paste into one cell",
  "m.paste_special": "Paste special",
  "m.insert": "Insert",
  "m.row_above": "Row above",
  "m.row_below": "Row below",
  "m.column_left": "Column left",
  "m.column_right": "Column right",
  "m.totals_row": "Totals row",
  "m.row": "Row",
  "m.column": "Column",
  "m.fill": "Fill",
  "m.down": "Down",
  "m.right": "Right",
  "m.filter": "Filter",
  "m.filter_by_this_cell_s_value": "Filter by this cell's value",
  "m.filter_column": "Filter column\u2026",
  "m.clear_filters": "Clear filters",
  "m.sort": "Sort",
  "m.format": "Format",
  "m.more_number_formats": "More number formats\u2026",
  "m.color_rules": "Color rules\u2026",
  "m.view": "View",
  "m.table": "Table",
  "m.prettify_table": "Prettify table",
  "m.reset_column_width": "Reset column width",
  "m.copy_as_csv": "Copy as CSV",
  "m.edit_value_formula": "Edit value / formula\u2026",
  "m.filtering_0_by_1": "Filtering {0} by {1}.",
  "m.power_tables_that_s_the_divider": "Power Tables Enhanced: that's the divider row (move the cursor to a content row).",
  "m.power_tables_click_a_table_cell": "Power Tables Enhanced: click a table cell (Reading view) or put the cursor in one (Editing view) first.",
  "m.0_cells_selected_1_2": "{0} cells selected ({1} \xD7 {2})",
  "m.column_0_row_1_1_1": "Column {0} \xB7 Row {1} (1 \xD7 1 cell)",
  "m.format_painter_locked_on_every_cell": "Format painter locked on. Every cell you click gets the look; Esc or the brush stops it.",
  "m.format_painter_off": "Format painter off.",
  "m.format_painter_on_holding_no_formatting": "Format painter on, holding no formatting. Click a cell to strip its look; click the brush again to keep going.",
  "m.format_painter_on_click_a_cell": "Format painter on. Click a cell to paint it; click the brush again to keep painting.",
  "m.link_removed_the_text_stays": "Link removed; the text stays.",
  "m.power_tables_put_some_text_in": "Power Tables Enhanced: put some text in the cell first, then link it.",
  "m.aligned_0_table_line_s": "Aligned {0} table line(s).",
  "m.power_tables_the_table_is_already": "Power Tables Enhanced: the table is already tidy.",
  "m.power_tables_phones_ignore_stored_column": "Power Tables Enhanced: phones ignore stored column widths so tables can shrink and wrap to fit; run auto-fit on a bigger screen.",
  "m.power_tables_auto_fit_needs_the": "Power Tables Enhanced: auto-fit needs the rendered table. View the note in Live Preview or Reading view.",
  "m.auto_fit_0_column_1_sized": "Auto-fit: {0} column{1} sized to fit.",
  "m.power_tables_the_columns_already_fit": "Power Tables Enhanced: the columns already fit their content.",
  "m.erase": "Erase",
  "m.draw_grid": "Draw grid",
  "m.draw_border": "Draw border",
  "m.border_pen_off": "Border pen off.",
  "m.line_color": "Line color",
  "m.default": "Default",
  "m.line_style": "Line style",
  "m.thin": "Thin",
  "m.thick": "Thick",
  "m.double": "Double",
  "m.dashed": "Dashed",
  "m.dotted": "Dotted",
  "m.borders": "Borders",
  "m.bottom_border": "Bottom border",
  "m.top_border": "Top border",
  "m.left_border": "Left border",
  "m.right_border": "Right border",
  "m.no_border": "No border",
  "m.all_borders": "All borders",
  "m.outside_borders_0": "Outside borders ({0})",
  "m.thick_outside_borders_0": "Thick outside borders ({0})",
  "m.stacked": "Stacked",
  "m.thick_bottom_border": "Thick bottom border",
  "m.double_bottom_border": "Double bottom border",
  "m.top_and_bottom_border": "Top and bottom border",
  "m.top_and_thick_bottom_border": "Top and thick bottom border",
  "m.top_and_double_bottom_border": "Top and double bottom border",
  "m.draw_borders": "Draw borders",
  "m.draw_border_grid": "Draw border grid",
  "m.erase_border": "Erase border",
  "m.line_color_0": "Line color: {0}",
  "m.line_style_0": "Line style: {0}",
  "m.rule_matched_0_cell_s_in": "Rule matched {0} cell(s) in that column.",
  "m.0_live_rule_1_active_on": "{0} live rule{1} active on this column.",
  "m.live_rules_removed_colors_already_painted": "Live rules removed. Colors already painted were left in place.",
  "m.power_tables_no_table_found": "Power Tables Enhanced: no table found.",
  "m.table_copied_to_the_clipboard_as": "Table copied to the clipboard as CSV.",
  "m.power_tables_the_clipboard_is_empty": "Power Tables Enhanced: the clipboard is empty.",
  "m.totals_row_added_with_0_live": "Totals row added with {0} live sum{1}.",
  "m.power_tables_the_table_already_has": "Power Tables Enhanced: the table already has column calcs, or nothing numeric to total.",
  "m.power_tables_nothing_to_import": "Power Tables Enhanced: nothing to import.",
  "m.imported_0_row_s": "Imported {0} row(s).",
  "m.power_tables_open_a_note_in_2": "Power Tables Enhanced: open a note in editing mode (or target a table cell) first.",
  "m.inserted_a_table_with_0_data": "Inserted a table with {0} data row(s).",
  "m.power_tables_include_an_empty_cell": "Power Tables Enhanced: include an empty cell in the selection (or leave one just below it) to hold the result.",
  "m.power_tables_no_numbers_in_the": "Power Tables Enhanced: no numbers in the selected cells.",
  "m.0_written_as_the_live_formula": "{0} written as the live formula ={1}({2}).",
  "m.power_tables_select_the_cells_to": "Power Tables Enhanced: select the cells to fill, or put the cursor in a cell with a row above it to copy.",
  "m.power_tables_select_the_cells_to_2": "Power Tables Enhanced: select the cells to fill, or put the cursor in a cell with a column to its left to copy.",
  "m.power_tables_nothing_to_fill_those": "Power Tables Enhanced: nothing to fill, those cells already match.",
  "m.filled_0_cell_1_2": "Filled {0} cell{1} {2}.",
  "m.power_tables_open_the_note_in": "Power Tables Enhanced: open the note in editing mode to copy cells.",
  "m.0_cell_1_cut_they_clear": "{0} cell{1} cut. They clear where they are when the paste lands.",
  "m.0_cell_1_copied": "{0} cell{1} copied.",
  "m.power_tables_nothing_to_paste_copy": "Power Tables Enhanced: nothing to paste. Copy some cells first.",
  "m.pasted_0_cell_1": "Pasted {0} cell{1}",
  "m.0_row_1_added": "{0} row{1} added",
  "m.source_cleared": "source cleared",
  "m.cut_left_in_place_it_came": "cut left in place, it came from another note",
  "m.0_past_the_last_column_dropped": "{0} past the last column dropped",
  "m.power_tables_nothing_to_paste": "Power Tables Enhanced: nothing to paste.",
  "m.pasted_into_0_cell_1": "Pasted into {0} cell{1}",
  "m.live_calc_removed_the_value_stays": "Live calc removed. The value stays as plain text.",
  "m.power_tables_no_numbers_found_in": "Power Tables Enhanced: no numbers found in that {0}.",
  "m.live_0_1_2_auto_updates": "\u03A3 live {0} {1}: {2} (auto-updates when the table changes)",
  "m.power_tables_that_cell_isn_t": "Power Tables Enhanced: that cell isn't a live calc.",
  "m.sorted_0_row_1_by_that": "Sorted {0} row{1} by that column ({2}).",
  "m.power_tables_nothing_to_sort_in": "Power Tables Enhanced: nothing to sort in that table.",
  "m.cell": "Cell",
  "m.prettify": "Prettify",
  "m.auto_fit_columns": "Auto-fit columns",
  "m.data": "Data",
  "m.data_validation": "Data validation\u2026",
  "m.summarize": "Summarize\u2026",
  "m.remove_duplicates": "Remove duplicates\u2026",
  "m.find_and_replace": "Find and replace\u2026",
  "m.paste_special_2": "Paste special\u2026",
  "m.import": "Import\u2026",
  "m.paste_rows": "Paste rows",
  "m.clear_colors_table": "Clear colors (table)",
  "m.clear_values": "Clear values",
  "m.this_table": "This table",
  "m.reference_guides": "Reference guides",
  "m.striped_rows": "Striped rows",
  "m.compact_rows": "Compact rows",
  "m.header_fill": "Header fill",
  "m.sticky_header": "Sticky header",
  "m.0_set_on_this_table": "{0} (set on this table)",
  "m.sum": "Sum",
  "m.average": "Average",
  "m.count_numbers": "Count numbers",
  "m.max": "Max",
  "m.min": "Min",
  "m.across_the_row": "Across the row\u2026",
  "m.more_functions": "More functions\u2026",
  "m.number_format": "Number format",
  "m.general": "General",
  "m.number": "Number",
  "m.currency": "Currency",
  "m.accounting": "Accounting",
  "m.short_date": "Short date",
  "m.long_date": "Long date",
  "m.time": "Time",
  "m.percentage": "Percentage",
  "m.count": "Count",
  "m.freeze_value_remove_live_calc": "Freeze value (remove live calc)",
  "m.sort_ascending_small_large_a_z": "Sort ascending (small \u2192 large, A \u2192 Z)",
  "m.sort_descending_large_small_z_a": "Sort descending (large \u2192 small, Z \u2192 A)",
  "m.power_tables_couldn_t_find_file": "Power Tables Enhanced: couldn't find file ",
  "m.power_tables_couldn_t_locate_that": "Power Tables Enhanced: couldn't locate that cell anymore. The note changed, so click the cell again.",
  "m.align_column_left": "Align column left",
  "m.align_column_center": "Align column center",
  "m.align_column_right": "Align column right",
  "m.sum_0_avg_1_count_2": "Sum {0}   \xB7   Avg {1}   \xB7   Count {2}",
  "m.power_tables_settings": "Power Tables Enhanced settings",
  "m.click_a_table_cell_to_begin": "Click a table cell to begin",
  "m.value_or_sum_b2_b4": "Value or =SUM(B2:B4)",
  "m.text": "Text",
  "m.undo": "Undo",
  "m.redo": "Redo",
  "m.what_the_buttons_after_this_act": "What the buttons after this act on: the targeted cell, its whole row, or its whole column",
  "m.bold_shift_row_ctrl_column": "Bold (Shift: row \xB7 Ctrl: column)",
  "m.italic_shift_row_ctrl_column": "Italic (Shift: row \xB7 Ctrl: column)",
  "m.strikethrough_shift_row_ctrl_column": "Strikethrough (Shift: row \xB7 Ctrl: column)",
  "m.column_alignment": "Column alignment",
  "m.borders_follows_apply_to": "Borders (follows Apply to)",
  "m.checkbox_adds_removes_on_the_cell": "Checkbox: adds/removes [ ] on the cell (follows Apply to); tick the box in Reading view",
  "m.highlight_with_the_last_highlight_color": "Highlight with the last highlight color (follows Apply to)",
  "m.format_painter_copies_colors_highlight_borders": "Format painter: copies colors, highlight, borders and number format. Click a cell to paint it, click the brush again to keep painting, Esc stops. Copying a plain cell strips formatting instead.",
  "m.wrap_the_cell_s_text_in": "Wrap the cell's text in a link, or edit the link it already has",
  "m.apply_to": "Apply to",
  "m.act_on_just_the_targeted_cell": "Act on just the targeted cell",
  "m.colors_text_styles_number_formats_and": "Colors, text styles, number formats, and Clear values act on the whole row",
  "m.colors_text_styles_number_formats_and_2": "Colors, text styles, number formats, and Clear values act on the whole column",
  "m.colors": "Colors",
  "m.highlight": "Highlight",
  "m.no_color": "No color",
  "m.more_colors": "More colors\u2026",
  "m.numbers": "Numbers",
  "m.sum_the_selection_or_the_column": "Sum the selection or the column; the arrow has Average, Count, Max and Min",
  "m.number_currency_accounting_date_time_and": "Number, currency, accounting, date, time and percent, previewed on this cell",
  "m.rows_columns_totals_sorting_and_tidying": "Rows, columns, totals, sorting and tidying",
  "m.fill_import_paste_csv_color_rules": "Fill, import, paste, CSV, color rules and clearing",
  "m.how_this_table_looks_guides_stripes": "How this table looks: guides, stripes, compact, header, sticky, filter",
  "m.sort_rows_by_the_targeted_column": "Sort rows by the targeted column, ascending",
  "m.sort_rows_by_the_targeted_column_2": "Sort rows by the targeted column, descending",
  "m.copy_the_top_of_the_selection": "Copy the top of the selection down, adjusting references (Excel's Ctrl+D)",
  "m.fill_2": "Fill \u2192",
  "m.copy_the_left_of_the_selection": "Copy the left of the selection right, adjusting references",
  "m.copy": "Copy",
  "m.copy_the_selected_cells_formulas_and": "Copy the selected cells, formulas and formatting included",
  "m.cut": "Cut",
  "m.cut_the_selected_cells_they_clear": "Cut the selected cells; they clear when the paste lands",
  "m.paste": "Paste",
  "m.put_the_copied_block_down_with": "Put the copied block down with its top-left on the targeted cell",
  "m.paste_2": "Paste\u2026",
  "m.paste_special_values_formulas_formats_or": "Paste special: values, formulas, formats or transposed",
  "m.paste_1_cell": "Paste 1 cell",
  "m.paste_the_clipboard_into_the_targeted": "Paste the clipboard into the targeted cell as one cell, keeping bold, lists, code and line breaks",
  "m.paste_csv_or_excel_data_into": "Paste CSV or Excel data into this table",
  "m.append_rows": "Append rows",
  "m.add_the_clipboard_s_rows_to": "Add the clipboard's rows to the bottom of the table (Excel, Sheets, or CSV)",
  "m.append_a_total_row_with_a": "Append a Total row with a live sum under every numeric column",
  "m.copy_csv": "Copy CSV",
  "m.copy_the_table_to_the_clipboard": "Copy the table to the clipboard as CSV",
  "m.rules": "Rules\u2026",
  "m.conditional_color_rule_for_the_targeted": "Conditional color rule for the targeted column",
  "m.dedupe": "Dedupe\u2026",
  "m.remove_rows_that_repeat_an_earlier": "Remove rows that repeat an earlier one",
  "m.replace": "Replace\u2026",
  "m.find_and_replace_text_throughout_this": "Find and replace text throughout this table",
  "m.group_the_rows_by_one_column": "Group the rows by one column and aggregate another into a new table",
  "m.list": "List\u2026",
  "m.data_validation_the_values_this_column": "Data validation: the values this column is allowed to hold",
  "m.re_pad_the_raw_markdown_so": "Re-pad the raw markdown so the table's pipes line up",
  "m.size_every_column_to_its_widest": "Size every column to its widest entry: the smallest width that still shows all the data",
  "m.clear_colors": "Clear colors",
  "m.remove_all_colors_from_the_table": "Remove all colors from the table",
  "m.clear_cell_contents_shift_row_ctrl": "Clear cell contents (Shift: row, Ctrl: column)",
  "m.guides": "Guides",
  "m.column_letters_and_row_numbers_on": "Column letters and row numbers on this table, which also select what they label (overrides the global setting)",
  "m.striped": "Striped",
  "m.tint_alternating_rows_on_this_table": "Tint alternating rows on this table (overrides the global setting)",
  "m.compact": "Compact",
  "m.reduce_cell_padding_on_this_table": "Reduce cell padding on this table (overrides the global setting)",
  "m.header": "Header",
  "m.fill_this_table_s_header_row": "Fill this table's header row (overrides the global setting)",
  "m.sticky": "Sticky",
  "m.keep_this_table_s_header_row": "Keep this table's header row pinned while scrolling (overrides the global setting)",
  "m.filter_buttons_on_this_table_s": "Filter buttons on this table's column headers (overrides the global setting)",
  "m.apply_to_sets_the_scope_for": "Apply to sets the scope for colors, text styles, number formats, and Clear values; hold Shift (row) or Ctrl (column) on any click for a one-off. Right-click a cell for row/column operations.",
  "m.0_shift_row_ctrl_column": "{0}  (Shift: row \xB7 Ctrl: column)",
  "m.close_color_picker": "Close color picker",
  "m.editing_view_targets_the_cell_at": "Editing view: targets the cell at the cursor. Reading view: click a cell first.",
  "m.close": "Close",
  "m.edit_link_2": "Edit link",
  "m.link_this_cell": "Link this cell",
  "m.text_to_display": "Text to display",
  "m.what_the_cell_reads": "What the cell reads",
  "m.address": "Address",
  "m.remove_link": "Remove link",
  "m.save": "Save",
  "m.link": "Link",
  "m.data_validation_2": "Data validation",
  "m.one_value_per_line_cells_in": "One value per line. Cells in this column get a chevron that offers them, so a status column is a click rather than a retype. ",
  "m.values_off_the_list_are_still": "Values off the list are still allowed: the note is the source of truth and a list cannot follow it out of the vault.",
  "m.todo_doing_done": "Todo\nDoing\nDone",
  "m.from_column": "From column",
  "m.remove_list": "Remove list",
  "m.summarize_table_2": "Summarize table",
  "m.groups_the_rows_by_one_column": "Groups the rows by one column and aggregates another, writing the result as a new table below this one. ",
  "m.it_is_a_snapshot_run_it": "It is a snapshot: run it again for fresh numbers.",
  "m.group_by": "Group by",
  "m.summarize_2": "Summarize",
  "m.insert_summary": "Insert summary",
  "m.remove_duplicate_rows_2": "Remove duplicate rows",
  "m.rows_repeating_an_earlier_one_on": "Rows repeating an earlier one on every ticked column are removed; the first of each set stays. ",
  "m.matching_ignores_case_untick_a_column": "Matching ignores case. Untick a column that should not count, like a row number or a note.",
  "m.remove_duplicates_2": "Remove duplicates",
  "m.tick_at_least_one_column_to": "Tick at least one column to compare.",
  "m.text_to_columns_2": "Text to columns",
  "m.splits_the_targeted_column_on_a": "Splits the targeted column on a separator, adding columns to its right for the extra pieces. ",
  "m.the_widest_value_decides_how_many": "The widest value decides how many are added, and what lands is text.",
  "m.separator": "Separator",
  "m.comma": "Comma",
  "m.semicolon": "Semicolon",
  "m.hyphen": "Hyphen",
  "m.other": "Other\u2026",
  "m.split": "Split",
  "m.enter_a_separator_to_split_on": "Enter a separator to split on.",
  "m.find_and_replace_in_this_table": "Find and replace in this table",
  "m.only_this_table_and_only_cells": "Only this table, and only cells holding text: a cell with a formula in it is left alone.",
  "m.find": "Find",
  "m.replace_with": "Replace with",
  "m.match_case": "Match case",
  "m.whole_cell_only": "Whole cell only",
  "m.replace_only_where_the_cell_is": "Replace only where the cell is exactly what you searched for",
  "m.replace_all": "Replace all",
  "m.enter_something_to_find": "Enter something to find.",
  "m.import_csv_excel_data_2": "Import CSV / Excel data",
  "m.paste_rows_copied_from_excel_sheets": "Paste rows copied from Excel/Sheets (tab-separated) or CSV text. The delimiter is detected automatically; with Replace, the first line becomes the header.",
  "m.replace_table": "Replace table",
  "m.edit_cell_value_formula_2": "Edit cell value / formula",
  "m.formulas_start_with_and_use_excel": "Formulas start with = and use Excel refs, counting the header as row 1: =SUM(B2:B4), =C2*1.08, =AVG(B2,B4). Anchor a reference with $ (=$B$2) to hold it still when the formula is filled. The computed value is stored in the note and recalculates automatically.",
  "m.apply": "Apply",
  "m.color_scale_min_max": "color scale (min\u2192max)",
  "m.data_bar": "data bar",
  "m.conditional_color_rules": "Conditional color rules",
  "m.rules_for_column_0_checked_top": "Rules for column {0}, checked top to bottom; the first match colors the cell. Colors you set by hand on individual cells always win.",
  "m.colors_every_matching_cell_in_column": "Colors every matching cell in column {0} of the targeted table. Add the rule to keep it live (it re-applies as values change, and each column can hold several), or apply it once.",
  "m.edit_this_rule": "Edit this rule",
  "m.remove_this_rule_colors_it_painted": "Remove this rule (colors it painted stay)",
  "m.remove_this_rule": "Remove this rule",
  "m.edit_rule_0": "Edit rule {0}",
  "m.new_rule": "New rule",
  "m.condition": "Condition",
  "m.matches_pattern": "matches pattern",
  "m.min_max_e_g_10_20": "min ~ max, e.g. 10 ~ 20",
  "m.pattern_e_g_f_150": "pattern, e.g. ^F-?150",
  "m.value_e_g_0": "value, e.g. 0",
  "m.a_bar_behind_every_numeric_cell": "A bar behind every numeric cell in this column, as long as the value is against the column's largest. ",
  "m.it_is_drawn_on_screen_and": "It is drawn on screen and never written to the note, so it re-scales itself as values change and as a filter hides rows.",
  "m.a_mark_before_every_numeric_cell": "A mark before every numeric cell, by which third of the column's range the value sits in. ",
  "m.drawn_on_screen_and_never_written": "Drawn on screen and never written to the note, so it keeps up as values change and as a filter hides rows.",
  "m.icons": "Icons",
  "m.traffic_lights": "\u25CF  traffic lights",
  "m.update_rule": "Update rule",
  "m.add_rule": "Add rule",
  "m.low_fill_column_minimum": "Low fill (column minimum)",
  "m.bar_color": "Bar color",
  "m.cell_fill": "Cell fill",
  "m.no_fill_this_rule_leaves_cell": "No fill: this rule leaves cell fills alone",
  "m.high_fill_column_maximum": "High fill (column maximum)",
  "m.text_color": "Text color",
  "m.no_text_color_this_rule_leaves": "No text color: this rule leaves text colors alone",
  "m.apply_once": "Apply once",
  "m.pick_a_low_and_a_high": "Pick a low and a high color for the scale.",
  "m.pick_a_color_for_the_bar": "Pick a color for the bar.",
  "m.between_needs_two_values_like_10": "Between needs two values, like 10 ~ 20.",
  "m.enter_a_pattern_note_and_can": `Enter a pattern (note: : ; " and | can't be used).`,
  "m.that_pattern_isn_t_a_valid": "That pattern isn't a valid regular expression.",
  "m.format_cells_2": "Format cells",
  "m.rewrites_matching_cells_in_the_chosen": "Rewrites matching cells in the chosen style once; the markdown stays the source of truth, so nothing hidden lingers.",
  "m.percent": "Percent",
  "m.date": "Date",
  "m.apply_to_0": "Apply to {0}",
  "m.keep_formatting_this_0_new_and": "Keep formatting this {0}; new and edited cells pick it up automatically",
  "m.symbol": "Symbol",
  "m.decimal_places": "Decimal places",
  "m.thousands_separator": "Thousands separator (,)",
  "m.negative_numbers": "Negative numbers",
  "m.search_settings": "Search settings...",
  "m.buy_me_a_coffee": "Buy me a coffee",
  "m.show_notifications": "Show notifications",
  "m.show_popup_notices_from_power_tables": "Show popup notices from Power Tables Enhanced. Turn off to keep Obsidian clear, especially on phones.",
  "m.when_off_power_tables_suppresses_every": "When off, Power Tables Enhanced suppresses every popup notice, including progress, success, warning, and error notices.",
  "m.panel_style": "Panel style",
  "m.where_the_power_tables_panel_lives": "Where the Power Tables Enhanced panel lives. Only one surface is ever shown; switching closes the other.",
  "m.the_panel_is_the_control_surface": "The panel is the control surface with the color swatches, number formats, and data tools. Sidebar docks it on the right like Backlinks; Floating makes it a small draggable window you can park beside a table.",
  "m.sidebar_pane": "Sidebar pane",
  "m.floating_panel": "Floating panel",
  "m.table_toolbar": "Table toolbar",
  "m.dock_a_formatting_row_and_a": "Dock a formatting row and a formula row over the table while the cursor is in one.",
  "m.puts_the_per_cell_tools_where": "Puts the per-cell tools where your hands are: alignment, text styles, colors, number formats and borders on one row, the formula bar on the row below, both docked under the editor's toolbar and only while you are in a table. With this on, the side panel drops those sections and keeps the per-table ones (Data, This table), so every control has one home instead of two. Phones always keep everything in the panel, where two extra rows would cost more than they give.",
  "m.auto_open_panel": "Auto-open panel",
  "m.reveal_the_panel_whenever_you_start": "Reveal the panel whenever you start working inside a table.",
  "m.putting_the_cursor_in_a_table": "Putting the cursor in a table, or selecting cells in one, opens the panel you chose above (sidebar or floating) so the table tools are at hand. Closing it leaves it closed while you keep working in that table; moving to another one offers it again. With this off, open it from the ribbon table icon or the Open panel command.",
  "m.open_panel_on_startup": "Open panel on startup",
  "m.opens_the_panel_as_soon_as": "Opens the panel as soon as Obsidian starts, without waiting for the first table edit or the ribbon icon.",
  "m.cell_reference_guides": "Cell reference guides",
  "m.show_excel_style_column_letters_above": "Show Excel-style column letters above and row numbers beside every table, and select by pressing them. The panel's This-table buttons override it per table.",
  "m.paints_column_letters_a_b_c": "Paints column letters (A, B, C) above and row numbers beside each table so cell references in formulas like =SUM(B2:B4) are easy to read and write. The header is row 1 and the first data row is 2, the same as Excel. They also select: press a letter to take its column, a number to take its row, the corner box to take the whole table, and drag along either rail, or Shift-press, to take a span. Nothing is stored in the note.",
  "m.subtly_tint_alternating_table_rows_the": "Subtly tint alternating table rows. The panel's This-table buttons override it per table.",
  "m.tints_every_other_row_so_wide": "Tints every other row so wide tables are easier to scan. Purely visual; the note itself never changes.",
  "m.fill_handle": "Fill handle",
  "m.put_excel_s_small_square_on": "Put Excel's small square on the corner of the selection, to drag a series or a copy into the cells around it.",
  "m.drag_the_square_on_the_bottom": "Drag the square on the bottom-right corner of the selection to fill the cells you drag over, and a label follows the pointer reading the value that will land there. What lands depends on what was selected, the way it does in a spreadsheet: dates walk a day (or a month, if the selection steps months), two numbers set their own step while a lone one copies, weekdays and month names walk, and text carrying a number increments it. Formulas are not extrapolated, they are copied with their references shifted to where they land, so =C2-B2 dragged down becomes =C3-B3. Anything with no series in it repeats. The whole drag is one edit, so it is one undo.",
  "m.compact_tables": "Compact tables",
  "m.reduce_table_cell_padding_the_panel": "Reduce table cell padding. The panel's This-table buttons override it per table.",
  "m.cuts_cell_padding_so_dense_tables": "Cuts cell padding so dense tables take less space and more rows fit on screen.",
  "m.fill_every_table_s_header_row": "Fill every table's header row with a color. The panel's This-table buttons override it per table.",
  "m.paints_every_table_s_header_row": "Paints every table's header row so headers stand out from the data. The color picker sets the fill; the toggle turns the feature on or off.",
  "m.header_fill_in_dark_mode": "Header fill in dark mode",
  "m.color_used_for_the_header_fill": "Color used for the header fill while the app is in dark mode. Until you change it, dark mode uses the same color as above.",
  "m.a_separate_header_color_used_only": "A separate header color used only while Obsidian is in dark mode, so a light fill does not glare there. Until you pick one, dark mode reuses the normal header color.",
  "m.sticky_headers": "Sticky headers",
  "m.keep_the_header_row_pinned_while": "Keep the header row pinned while a long table scrolls. The panel's This-table buttons override it per table.",
  "m.pins_the_header_row_to_the": "Pins the header row to the top of the pane while a long table scrolls beneath it, like frozen panes in a spreadsheet.",
  "m.a_filter_button_on_every_column": "A filter button on every column header, in both Reading view and Live Preview. Filtering hides rows on screen; the only thing written to the note is the filter itself, on the header cell. The panel's This-table buttons override it per table.",
  "m.puts_excel_s_filter_button_on": "Puts Excel's filter button on each column header. The dropdown sorts the column, ticks the values to keep, or takes a condition (contains, begins with, greater than, between, is empty). Rows failing any column's filter are hidden on screen; no row is ever rewritten. The filter is stored on the header cell, so it survives reopening the note, sorts, and column moves, and it clears from the funnel or from Clear all filters.",
  "m.hide_cell_markup_while_editing": "Hide cell markup while editing",
  "m.in_live_preview_collapse_the_span": "In Live Preview, collapse the <span> wrapper and whole-value **bold** / *italic* / ~~strike~~ markers when a cell is edited, keeping the cell rendered with its colors. Source mode always shows the raw markup.",
  "m.colors_and_formats_live_in_a": "Colors and formats live in a small <span> wrapper inside each cell's markdown. With this on, Live Preview keeps that wrapper hidden while you edit, so you see the rendered cell instead of raw HTML. Turn it off to always see exactly what is stored.",
  "m.palette": "Palette",
  "m.the_colors_offered_by_the_panel": "The colors offered by the panel's swatch grid. Comma-separated hex values, 8 per row, up to 32. Reopen the panel to see changes.",
  "m.these_are_the_swatches_you_click": "These are the swatches you click in the panel's Colors section; Fill, Text, and Highlight all draw from this one grid. Enter hex colors separated by commas, like #FFEE00, #0B6BCB. Every 8 colors start a new swatch row: the default set is a row of soft fills, a row of stronger fills, and a row of text colors.",
  "m.palette_dark_mode": "Palette (dark mode)",
  "m.optional_swatches_shown_while_the_app": "Optional: swatches shown while the app is in dark mode, same format as above. Leave empty to use one palette everywhere.",
  "m.an_optional_second_palette_shown_while": "An optional second palette shown while Obsidian is in dark mode, for colors that would look washed out on a dark background. Same comma-separated hex format, 8 per row. Leave it empty to use the main palette everywhere.",
  "m.panel": "Panel",
  "m.appearance": "Appearance",
  "m.ascending": "ascending",
  "m.descending": "descending",
  "m.scope_cell": "cell",
  "m.scope_row": "row",
  "m.scope_column": "column",
  "m.scope_table": "table",
  "m.fn_sum": "sum",
  "m.fn_average": "average",
  "m.fn_min": "min",
  "m.fn_max": "max",
  "m.fn_count": "count",
  "m.flt_showing": "showing",
  "m.flt_hiding": "hiding",
  "m.flt_equals": "equals",
  "m.flt_contains": "contains",
  "m.flt_between": "between",
  "m.between_10_20": "Between (10 ~ 20)",
  "m.rule_matches": "matches",
  "m.rule_icon_set": "icon set",
  "m.delete": "Delete",
  "m.url_placeholder": "https://example.com or a note name",
  "m.fill_list_from_column": "Fill the list from the values this column already holds",
  "m.space": "Space",
  "m.tab": "Tab",
  "m.rule_ge": "greater than or equal to",
  "m.rule_le": "less than or equal to",
  "m.rule_ne": "not equal to",
  "m.rule_outside": "outside the range (spec limits)",
  "m.rule_dup": "duplicate values",
  "m.rule_uniq": "unique values",
  "m.rule_max": "column maximum",
  "m.rule_min": "column minimum",
  "m.rule_formula": "formula is true",
  "m.rule_formula_placeholder": "formula for row 2, e.g. =B2>C2",
  "m.rule_formula_needs_eq": "A formula rule starts with =, written for the first data row (row 2).",
  "v.required": "This cell is required.",
  "v.not_number": "Enter a number.",
  "v.not_integer": "Enter a whole number.",
  "v.between": "Enter a value between {0} and {1}.",
  "v.min": "Enter a value of at least {0}.",
  "v.max": "Enter a value of at most {0}.",
  "v.not_date": "Enter a date (for example 2026-04-01).",
  "v.date_min": "Enter a date on or after {0}.",
  "v.date_max": "Enter a date on or before {0}.",
  "v.not_in_list": "Choose one of: {0}.",
  "v.not_checkbox": "This column holds checkboxes ([ ] or [x]).",
  "v.min_len": "Enter at least {0} characters.",
  "v.max_len": "Enter at most {0} characters.",
  "v.custom": "The value does not meet this column's condition.",
  "c.auto": "Auto",
  "c.bins": "Histogram bins",
  "c.col_help": "Column letter (A) or header text. Empty = row numbers.",
  "c.colors": "Colors",
  "c.copied": "SVG copied to the clipboard.",
  "c.copy_svg": "Copy as SVG",
  "c.dialog_title": "Chart",
  "c.edit": "Edit chart",
  "c.err_no_table": "No table found for this chart. Name a table (Table name command) and set it in the chart.",
  "c.err_note": "Note not found: {0}",
  "c.err_table": 'No table named "{0}" was found.',
  "c.height": "Height (px)",
  "c.legend": "Legend",
  "c.legend_top": "Top",
  "c.legend_bottom": "Bottom",
  "c.legend_right": "Right",
  "c.legend_none": "Hidden",
  "c.line_style": "Line style",
  "c.line_solid": "Solid",
  "c.line_dashed": "Dashed",
  "c.line_dotted": "Dotted",
  "c.lines": "Draw as lines (combo)",
  "c.lines_help": "For combo charts: these series are lines, the rest bars.",
  "c.log_x": "Logarithmic X axis",
  "c.log_y": "Logarithmic Y axis",
  "c.markers": "Show markers",
  "c.ref_help": "label=value, separated by commas. Add :#color for a color, x: for a vertical line.",
  "c.ref_lines": "Reference lines",
  "c.ref_placeholder": "limit=100, lower=50:#e15759",
  "c.refresh": "Redraw",
  "c.save_svg": "Save as SVG file",
  "c.saved": "Saved {0}",
  "c.skip_last": "Ignore last rows",
  "c.skip_last_help": "Leave out a totals row at the bottom, for example.",
  "c.table": "Table",
  "c.table_help": "Table name in this note, or [Note]name for another note. Empty = the table above.",
  "c.title": "Title",
  "c.trend": "Trend line",
  "c.trend_none": "None",
  "c.trend_linear": "Linear",
  "c.trend_poly2": "Polynomial (2nd order)",
  "c.trend_exp": "Exponential",
  "c.trend_log": "Logarithmic",
  "c.trend_movavg": "Moving average",
  "c.type": "Chart type",
  "c.type_bar": "Column",
  "c.type_hbar": "Bar",
  "c.type_stacked": "Stacked column",
  "c.type_line": "Line",
  "c.type_scatter": "Scatter",
  "c.type_pie": "Pie",
  "c.type_donut": "Donut",
  "c.type_area": "Area",
  "c.type_histogram": "Histogram",
  "c.type_box": "Box plot",
  "c.type_radar": "Radar",
  "c.type_combo": "Combo (column + line)",
  "c.type_pareto": "Pareto",
  "c.warn_column": 'Column "{0}" was not found.',
  "c.warn_no_numbers": "The selected columns contain no numbers.",
  "c.width": "Width (px)",
  "c.x": "Category / X column",
  "c.x_max": "X axis maximum",
  "c.x_min": "X axis minimum",
  "c.x_title": "X axis title",
  "c.y": "Value columns",
  "c.y2": "Secondary axis columns",
  "c.y2_title": "Secondary axis title",
  "c.y_max": "Y axis maximum",
  "c.y_min": "Y axis minimum",
  "c.y_title": "Y axis title",
  "c.y_unit": "Y axis unit",
  "e.apply": "Apply",
  "e.bold": "Bold",
  "e.bottom": "Bottom",
  "e.cell_style_title": "Cell style",
  "e.center": "Center",
  "e.cmd_cell_style": "Cell style (alignment, size, padding, wrap)\u2026",
  "e.cmd_check_validation": "Check input rules in this table",
  "e.cmd_clear_formats": "Clear formats",
  "e.cmd_export_csv": "Export table as CSV file",
  "e.cmd_export_tsv": "Export table as TSV file",
  "e.cmd_export_xlsx": "Export table as Excel (.xlsx) file",
  "e.cmd_import_file": "Import CSV / TSV / Excel file as a table\u2026",
  "e.cmd_insert_chart": "Insert chart\u2026",
  "e.cmd_recalc": "Recalculate (TODAY, NOW, other notes)",
  "e.cmd_table_id": "Table name\u2026",
  "e.cmd_validation": "Input rule for this column\u2026",
  "e.conflict_notice": "Power Tables Enhanced: the original Power Tables plugin is also enabled. Both edit the same tables, so turn one of them off to avoid double edits.",
  "e.decoration": "Underline / strikethrough",
  "e.default": "Default",
  "e.font_size": "Font size",
  "e.font_style": "Italic",
  "e.font_weight": "Weight",
  "e.formats_cleared": "Formats cleared. Values and formulas are kept.",
  "e.formula_needs_eq": 'A custom condition must start with "=".',
  "e.h_align": "Horizontal alignment",
  "e.italic": "Italic",
  "e.justify": "Justify",
  "e.lang_auto": "Follow Obsidian",
  "e.lang_reload": "Language saved. Reload Obsidian, or turn the plugin off and on, to apply it.",
  "e.left": "Left",
  "e.line_n": "line {0}",
  "e.middle": "Middle",
  "e.no_table": "Place the cursor in a table first.",
  "e.none": "None",
  "e.normal": "Normal",
  "e.open_note_first": "Open a note in editing view first.",
  "e.padding": "Padding",
  "e.recalc_done": "Recalculating\u2026",
  "e.remove_id": "Remove name",
  "e.remove_rule": "Remove rule",
  "e.reset_styles": "Reset these styles",
  "e.right": "Right",
  "e.scope": "Apply to",
  "e.set_language": "Language / \u8A00\u8A9E",
  "e.set_language_desc": "Language of menus, dialogs and messages.",
  "e.set_language_help": "Stored on this device. Function names in formulas stay in English in both languages.",
  "e.set_units": "Units",
  "e.set_units_desc": "Unit suffixes recognised after numbers, separated by commas.",
  "e.set_units_help": 'A cell such as "12.5 mm" is read as the number 12.5 with the unit mm. Units are display only; values are never converted.',
  "e.set_validation_warn": "Warn on input rule violations",
  "e.set_validation_warn_desc": "Show a notice when an edited cell breaks its column's input rule.",
  "e.set_validation_warn_help": "The value is kept either way; the warning never blocks typing.",
  "e.strike": "Strikethrough",
  "e.about_desc": "Spreadsheet-grade editing for plain Markdown tables: formulas, cross-table references, units, validation, conditional formats, charts, CSV/XLSX, and Japanese/English UI. Based on Power Tables.",
  "e.about_support": ". One page covers every Power Plugin, so mention {0} in the note, and say what would make it better while you are there. A good deal of what is in these plugins started as someone's note.",
  "e.add_column": "+ Column",
  "e.add_row": "+ Row",
  "e.auto_fit": "Auto-fit",
  "e.autofilter": "AutoFilter",
  "e.autosum": "AutoSum",
  "e.csv_placeholder": "Date,Amount\n1/1/2026,500\n1/2/2026,1800",
  "e.demo_table": `| <span class="ptb" data-w="140">Item</span> | Amount | Status |
| --- | ---: | --- |
| <span class="ptb" style="background:#EFEAFC">Design</span> | $1,200.00 | [x] Done |
| <span class="ptb" style="color:#0B6BCB">**Build**</span> | $3,400.00 | [ ] In progress |
| <span class="ptb ptb-hl" style="background:#BEE9CF">Launch</span> | $150.00 | [ ] Waiting |
| **Total** | <span class="ptb" data-calc="sum:col">$4,750.00</span> | <span class="ptb" data-f="=COUNTIF(C1:C3,'[x] Done')">1</span> |
| Fee (10%) | =ROUND(B4*0.1,2) | |

Try it: click any cell and use the sidebar, drag-select the amounts to see the stats chip, tick the checkboxes in Reading view, or right-click a cell for row and column operations.
`,
  "e.fill_down_short": "Fill \u2193",
  "e.flt_phrase": "{0} {1}",
  "e.lbl_blank": "(blank)",
  "e.lbl_empty": "(empty)",
  "e.pen_hint": "{0}: drag over cells. Esc or the same button to stop.",
  "e.tab_general": "General",
  "e.tab_enhanced": "Enhanced",
  "e.table_id": "Name",
  "e.table_id_help": "A name lets formulas and charts refer to this table: =sales!B2, =SUM([Note]sales!B2:B9). Letters, digits, _ and Japanese; not a cell address such as A1.",
  "e.table_id_invalid": "Use letters, digits, _ or Japanese, starting with a letter, and not a cell address.",
  "e.table_id_taken": "Another table in this note already has this name.",
  "e.table_id_taken_list": "Names in use: {0}",
  "e.table_id_title": "Table name",
  "e.top": "Top",
  "e.unchanged": "Unchanged",
  "e.underline": "Underline",
  "e.underline_strike": "Underline and strikethrough",
  "e.v_align": "Vertical alignment",
  "e.val_formula": "Custom condition",
  "e.val_formula_help": "A formula written for the first data row; the cell is valid when it is TRUE or non-zero.",
  "e.val_list_help": "Choices come from the column's dropdown list (Data validation list).",
  "e.val_max": "Maximum",
  "e.val_max_len": "Maximum length",
  "e.val_message": "Message",
  "e.val_min": "Minimum",
  "e.val_min_len": "Minimum length",
  "e.val_required": "Required (no blanks)",
  "e.val_type": "Allow",
  "e.val_type_any": "Any value",
  "e.val_type_int": "Whole number",
  "e.val_type_dec": "Decimal",
  "e.val_type_date": "Date",
  "e.val_type_list": "List",
  "e.val_type_check": "Checkbox",
  "e.val_type_text": "Text length",
  "e.validation_help": "Applies to the whole column. Values that break the rule are kept, and reported.",
  "e.validation_title": "Input rule",
  "e.validation_warn": "Input rule: {0}",
  "e.violations_none": "Every cell follows its column's input rule.",
  "e.violations_title": "Input rule check: {0} problem(s)",
  "e.wrap": "Wrap text",
  "e.wrap_off": "Do not wrap",
  "e.wrap_on": "Wrap",
  "e.wrap_pre": "Keep line breaks",
  "m.label_column": "{0} (column)",
  "m.label_row": "{0} (row)",
  "m.ok": "OK",
  "m.sigma_insert": "\u03A3 Insert",
  "m.stats_extra": "Min {0}   \xB7   Max {1}   \xB7   Numbers {2}   \xB7   Cells {3}",
  "x.encoding": "The file was read as {0}.",
  "x.exported": "Exported {0}",
  "x.import_empty": "The file contains no data.",
  "x.import_failed": "Could not read the file: {0}",
  "x.imported": "Imported {0} rows \xD7 {1} columns.",
  "x.imported_sheet": 'Only the first sheet ("{0}") was imported.',
  "x.note_borders": "Cell borders are not exported.",
  "x.note_calc": "Live totals (\u03A3) are exported as their current values.",
  "x.note_comments": "Comments were not imported.",
  "x.note_cond": "Conditional formatting was not imported.",
  "x.note_drawings": "Charts, shapes and images were not imported.",
  "x.note_lists": "Dropdown lists are not exported.",
  "x.note_merged": "Merged cells were split; the value stays in the top-left cell.",
  "x.note_rules": "Conditional colors and input rules are not exported; the colors already shown are kept as fills.",
  "x.note_shared_formula": "Some copied (shared) formulas were imported as values.",
  "x.note_sheets": "The workbook has {0} sheets.",
  "x.note_text_only": "CSV/TSV hold values only: colors and formats are not included.",
  "x.note_theme_colors": "Theme colors could not be converted and were left out.",
  "x.note_validation": "Data validation was not imported.",
  "x.note_xref": "Formulas that refer to other tables or notes are exported as values.",
  "x.report_intro": "Some features could not be carried over:",
  "f.ABS": "Absolute value.",
  "f.ACOS": "Arccosine, in radians.",
  "f.AND": "TRUE when every argument is true.",
  "f.ASIN": "Arcsine, in radians.",
  "f.ATAN": "Arctangent, in radians.",
  "f.ATAN2": "Angle of the point (x, y) from the X axis, in radians.",
  "f.AVERAGE": "Average of the numbers.",
  "f.AVERAGEIF": "Average of the cells that meet a condition.",
  "f.AVERAGEIFS": "Average of the cells that meet every condition.",
  "f.AVG": "Same as AVERAGE.",
  "f.CEILING": "Rounds up to the nearest multiple.",
  "f.CONCAT": "Joins text.",
  "f.COS": "Cosine of an angle in radians.",
  "f.COUNT": "Counts the numbers.",
  "f.COUNTA": "Counts the non-empty cells.",
  "f.COUNTBLANK": "Counts the empty cells.",
  "f.COUNTIF": "Counts the cells that meet a condition.",
  "f.COUNTIFS": "Counts the cells that meet every condition.",
  "f.DATE": "A date from year, month and day.",
  "f.DAY": "Day of the month (1\u201331).",
  "f.DAYS": "Days between two dates.",
  "f.DEGREES": "Radians to degrees.",
  "f.EDATE": "The date a number of months away.",
  "f.EOMONTH": "Last day of the month a number of months away.",
  "f.EXP": "e raised to a power.",
  "f.FALSE": "The logical value FALSE.",
  "f.FIND": "Position of text, case-sensitive.",
  "f.FLOOR": "Rounds down to the nearest multiple.",
  "f.HLOOKUP": "Looks across the first row and returns a value from a row below.",
  "f.HOUR": "Hour of a time (0\u201323).",
  "f.IF": "One value when the condition is true, another when false.",
  "f.IFERROR": "A fallback when the value is an error.",
  "f.IFS": "The value of the first true condition.",
  "f.INDEX": "The value at a row and column of a range.",
  "f.INT": "Rounds down to an integer.",
  "f.LARGE": "The k-th largest value.",
  "f.LEFT": "Characters from the start of text.",
  "f.LEN": "Number of characters.",
  "f.LN": "Natural logarithm.",
  "f.LOG": "Logarithm (base 10 by default).",
  "f.LOG10": "Base-10 logarithm.",
  "f.LOWER": "Text in lowercase.",
  "f.MATCH": "Position of a value in a range.",
  "f.MAX": "Largest value.",
  "f.MAXIFS": "Largest value among cells that meet every condition.",
  "f.MEDIAN": "Median.",
  "f.MID": "Characters from the middle of text.",
  "f.MIN": "Smallest value.",
  "f.MINIFS": "Smallest value among cells that meet every condition.",
  "f.MINUTE": "Minute of a time (0\u201359).",
  "f.MOD": "Remainder after division.",
  "f.MONTH": "Month of a date (1\u201312).",
  "f.NETWORKDAYS": "Working days between two dates (Mon\u2013Fri).",
  "f.NOT": "Reverses TRUE and FALSE.",
  "f.NOW": "The current date and time (updates on recalculation).",
  "f.OR": "TRUE when any argument is true.",
  "f.PI": "The number \u03C0.",
  "f.POWER": "A number raised to a power.",
  "f.PRODUCT": "Multiplies the numbers.",
  "f.PROPER": "Capitalises each word.",
  "f.RADIANS": "Degrees to radians.",
  "f.RANK": "Rank of a number in a list.",
  "f.REPT": "Repeats text.",
  "f.RIGHT": "Characters from the end of text.",
  "f.ROUND": "Rounds to a number of digits.",
  "f.ROUNDDOWN": "Rounds toward zero.",
  "f.ROUNDUP": "Rounds away from zero.",
  "f.SEARCH": "Position of text, ignoring case.",
  "f.SECOND": "Second of a time (0\u201359).",
  "f.SIGN": "1, 0 or -1 by the sign of the number.",
  "f.SIN": "Sine of an angle in radians.",
  "f.SMALL": "The k-th smallest value.",
  "f.SPARKLINE": "A small bar chart drawn with characters.",
  "f.SQRT": "Square root.",
  "f.STDEV": "Sample standard deviation.",
  "f.STDEVP": "Population standard deviation.",
  "f.SUBSTITUTE": "Replaces text.",
  "f.SUBTOTAL": "A subtotal that skips rows hidden by a filter.",
  "f.SUM": "Adds the numbers.",
  "f.SUMIF": "Sum of the cells that meet a condition.",
  "f.SUMIFS": "Sum of the cells that meet every condition.",
  "f.SUMPRODUCT": "Sum of the products of matching cells.",
  "f.SWITCH": "The result matching the expression's value.",
  "f.TAN": "Tangent of an angle in radians.",
  "f.TEXTJOIN": "Joins text with a delimiter.",
  "f.TODAY": "Today's date (updates on recalculation).",
  "f.TRIM": "Removes extra spaces.",
  "f.TRUE": "The logical value TRUE.",
  "f.UPPER": "Text in uppercase.",
  "f.VALUE": "Text to a number.",
  "f.VAR": "Sample variance.",
  "f.VARP": "Population variance.",
  "f.VLOOKUP": "Looks down the first column and returns a value from a column to the right.",
  "f.WEEKDAY": "Day of the week as a number (1 = Sunday).",
  "f.WORKDAY": "The date a number of working days away.",
  "f.XLOOKUP": "Finds a value and returns the matching item from another range.",
  "f.YEAR": "Year of a date.",
  "e.menu_enhanced": "Enhanced",
  "e.cmd_freeze": "Freeze columns\u2026",
  "e.cmd_hide_column": "Hide this column",
  "e.cmd_show_columns": "Show all hidden columns",
  "e.freeze_title": "Freeze columns",
  "e.freeze_help": "The first columns stay in view while the table scrolls sideways. Stored with the table; only the screen changes.",
  "e.freeze_count": "Columns to freeze",
  "e.freeze_none": "None",
  "e.freeze_n": "{0} (up to column {1})",
  "e.column_hidden": 'Column {0} is hidden. Its data stays in the note; use "Show all hidden columns" to bring it back.',
  "e.cannot_hide_all": "The last visible column cannot be hidden.",
  "e.fmt_scientific": "Scientific",
  "e.fmt_elapsed": "Elapsed time",
  "e.fmt_custom": "Custom",
  "e.fmt_elapsed_base": "The cell value counts",
  "e.fmt_elapsed_h": "hours \u2192 h:mm:ss",
  "e.fmt_elapsed_m": "minutes \u2192 h:mm:ss",
  "e.fmt_elapsed_s": "seconds \u2192 h:mm:ss",
  "e.fmt_elapsed_help": "Hours are not wrapped at 24, so 27.5 hours shows as 27:30:00.",
  "e.fmt_unit": "Unit",
  "e.fmt_unit_help": "Shown after the number, for display only. The value is never converted.",
  "e.fmt_pattern": "Format code",
  "e.fmt_pattern_help": 'Excel-style codes: 0 # , . % E+00 "text" and a second section after ; for negatives (positive;negative).'
};

// src/i18n/ja.ts
var JA = {
  "m.align_left": "\u5DE6\u63C3\u3048",
  "m.align_center": "\u4E2D\u592E\u63C3\u3048",
  "m.align_right": "\u53F3\u63C3\u3048",
  "m.all": "\u3059\u3079\u3066",
  "m.values": "\u5024",
  "m.formulas": "\u6570\u5F0F",
  "m.formats": "\u66F8\u5F0F",
  "m.transpose": "\u884C\u5217\u3092\u5165\u308C\u66FF\u3048",
  "m.greater_than": "\u3088\u308A\u5927\u304D\u3044",
  "m.less_than": "\u3088\u308A\u5C0F\u3055\u3044",
  "m.begins_with": "\u3067\u59CB\u307E\u308B",
  "m.ends_with": "\u3067\u7D42\u308F\u308B",
  "m.is_empty": "\u7A7A\u767D",
  "m.is_not_empty": "\u7A7A\u767D\u4EE5\u5916",
  "m.and_0_more": " \u307B\u304B{0}\u4EF6",
  "m.power_tables": "Power Tables Enhanced",
  "m.open_panel": "\u30D1\u30CD\u30EB\u3092\u958B\u304F",
  "m.toggle_floating_panel": "\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\u30D1\u30CD\u30EB\u306E\u8868\u793A\u5207\u66FF",
  "m.clear_colors_in_current_cell": "\u73FE\u5728\u306E\u30BB\u30EB\u306E\u8272\u3092\u30AF\u30EA\u30A2",
  "m.clear_all_colors_in_current_table": "\u73FE\u5728\u306E\u8868\u306E\u8272\u3092\u3059\u3079\u3066\u30AF\u30EA\u30A2",
  "m.fill_with_last_color": "\u76F4\u524D\u306E\u8272\u3067\u5857\u308A\u3064\u3076\u3057",
  "m.fill_down": "\u4E0B\u65B9\u5411\u3078\u30B3\u30D4\u30FC",
  "m.fill_right": "\u53F3\u65B9\u5411\u3078\u30B3\u30D4\u30FC",
  "m.filter_this_column": "\u3053\u306E\u5217\u3092\u30D5\u30A3\u30EB\u30BF\u30FC\u2026",
  "m.clear_all_filters_in_this_table": "\u3053\u306E\u8868\u306E\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u3059\u3079\u3066\u89E3\u9664",
  "m.data_validation_column_list": "\u5165\u529B\u898F\u5247\uFF08\u30EA\u30B9\u30C8\uFF09\u2026",
  "m.copy_cells": "\u30BB\u30EB\u3092\u30B3\u30D4\u30FC",
  "m.cut_cells": "\u30BB\u30EB\u3092\u5207\u308A\u53D6\u308A",
  "m.paste_cells": "\u30BB\u30EB\u3092\u8CBC\u308A\u4ED8\u3051",
  "m.paste_special_values": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF1A\u5024",
  "m.paste_special_formulas": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF1A\u6570\u5F0F",
  "m.paste_special_formats": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF1A\u66F8\u5F0F",
  "m.paste_special_transpose": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF1A\u884C\u5217\u3092\u5165\u308C\u66FF\u3048",
  "m.paste_into_a_single_cell": "1\u3064\u306E\u30BB\u30EB\u306B\u8CBC\u308A\u4ED8\u3051",
  "m.color_text_with_last_color": "\u76F4\u524D\u306E\u8272\u3067\u6587\u5B57\u8272\u3092\u8A2D\u5B9A",
  "m.highlight_with_last_color": "\u76F4\u524D\u306E\u8272\u3067\u30CF\u30A4\u30E9\u30A4\u30C8",
  "m.toggle_live_column_sum_in_current": "\u73FE\u5728\u306E\u30BB\u30EB\u3067\u5217\u306E\u81EA\u52D5\u5408\u8A08\u3092\u5207\u66FF",
  "m.toggle_live_row_sum_in_current": "\u73FE\u5728\u306E\u30BB\u30EB\u3067\u884C\u306E\u81EA\u52D5\u5408\u8A08\u3092\u5207\u66FF",
  "m.sort_table_by_current_column_ascending": "\u73FE\u5728\u306E\u5217\u3067\u8868\u3092\u4E26\u3079\u66FF\u3048\uFF08\u6607\u9806\uFF09",
  "m.sort_table_by_current_column_descending": "\u73FE\u5728\u306E\u5217\u3067\u8868\u3092\u4E26\u3079\u66FF\u3048\uFF08\u964D\u9806\uFF09",
  "m.move_row_up": "\u884C\u3092\u4E0A\u3078\u79FB\u52D5",
  "m.move_row_down": "\u884C\u3092\u4E0B\u3078\u79FB\u52D5",
  "m.move_column_left": "\u5217\u3092\u5DE6\u3078\u79FB\u52D5",
  "m.move_column_right": "\u5217\u3092\u53F3\u3078\u79FB\u52D5",
  "m.insert_row_above": "\u4E0A\u306B\u884C\u3092\u633F\u5165",
  "m.insert_row_below": "\u4E0B\u306B\u884C\u3092\u633F\u5165",
  "m.insert_column_left": "\u5DE6\u306B\u5217\u3092\u633F\u5165",
  "m.insert_column_right": "\u53F3\u306B\u5217\u3092\u633F\u5165",
  "m.duplicate_row": "\u884C\u3092\u8907\u88FD",
  "m.delete_row": "\u884C\u3092\u524A\u9664",
  "m.delete_column": "\u5217\u3092\u524A\u9664",
  "m.clear_cell_contents": "\u30BB\u30EB\u306E\u5185\u5BB9\u3092\u30AF\u30EA\u30A2",
  "m.import_csv_excel_data": "CSV / Excel \u30C7\u30FC\u30BF\u3092\u30A4\u30F3\u30DD\u30FC\u30C8\u2026",
  "m.paste_data_from_the_clipboard_append": "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306E\u30C7\u30FC\u30BF\u3092\u8CBC\u308A\u4ED8\u3051\uFF08\u884C\u3092\u8FFD\u52A0\uFF09",
  "m.insert_totals_row": "\u96C6\u8A08\u884C\u3092\u633F\u5165",
  "m.prettify_table_align_pipes": "\u8868\u3092\u6574\u5F62\uFF08\u533A\u5207\u308A\u7DDA\u3092\u63C3\u3048\u308B\uFF09",
  "m.auto_fit_column_widths": "\u5217\u5E45\u3092\u81EA\u52D5\u8ABF\u6574",
  "m.insert_demo_table": "\u30C7\u30E2\u7528\u306E\u8868\u3092\u633F\u5165",
  "m.power_tables_open_a_note_in": "Power Tables Enhanced\uFF1A\u5148\u306B\u30CE\u30FC\u30C8\u3092\u7DE8\u96C6\u30E2\u30FC\u30C9\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.demo_table_inserted_the_fee_row": "\u30C7\u30E2\u7528\u306E\u8868\u3092\u633F\u5165\u3057\u307E\u3057\u305F\u3002\u624B\u6570\u6599\u884C\u306E\u6570\u5F0F\u306F\u6700\u521D\u306E\u518D\u8A08\u7B97\u3067\u6709\u52B9\u306B\u306A\u308A\u307E\u3059\u3002",
  "m.copy_table_as_csv": "\u8868\u3092 CSV \u3068\u3057\u3066\u30B3\u30D4\u30FC",
  "m.edit_cell_value_formula": "\u30BB\u30EB\u306E\u5024 / \u6570\u5F0F\u3092\u7DE8\u96C6\u2026",
  "m.remove_duplicate_rows": "\u91CD\u8907\u884C\u3092\u524A\u9664\u2026",
  "m.transpose_table": "\u8868\u306E\u884C\u5217\u3092\u5165\u308C\u66FF\u3048",
  "m.text_to_columns": "\u533A\u5207\u308A\u4F4D\u7F6E\u3067\u5217\u306B\u5206\u5272\u2026",
  "m.find_and_replace_in_table": "\u8868\u5185\u3067\u691C\u7D22\u3068\u7F6E\u63DB\u2026",
  "m.summarize_table": "\u8868\u3092\u96C6\u8A08\u2026",
  "m.conditional_color_rule": "\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u2026",
  "m.format_cells": "\u30BB\u30EB\u306E\u66F8\u5F0F\u8A2D\u5B9A\u2026",
  "m.copy_debug_report_troubleshooting": "\u30C7\u30D0\u30C3\u30B0\u60C5\u5831\u3092\u30B3\u30D4\u30FC\uFF08\u30C8\u30E9\u30D6\u30EB\u30B7\u30E5\u30FC\u30C6\u30A3\u30F3\u30B0\uFF09",
  "m.power_tables_watching_editors_for_12": "Power Tables Enhanced\uFF1A12\u79D2\u9593\u30A8\u30C7\u30A3\u30BF\u30FC\u3092\u76E3\u8996\u3057\u307E\u3059\uFF08\u66F8\u5F0F\u4ED8\u304D\u306E\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\uFF09",
  "m.power_tables_debug_report_copied_to": "Power Tables Enhanced\uFF1A\u30C7\u30D0\u30C3\u30B0\u60C5\u5831\u3092\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002GitHub \u306E Issue \u306B\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.select_the_whole_table": "\u8868\u5168\u4F53\u3092\u9078\u629E",
  "m.select_0_1_or_drag_to": "{0} {1} \u3092\u9078\u629E\uFF08\u30C9\u30E9\u30C3\u30B0\u3067\u7BC4\u56F2\u3092\u62E1\u5927\uFF09",
  "m.drag_to_fill_a_series_where": "\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u30AA\u30FC\u30C8\u30D5\u30A3\u30EB\uFF1A\u9023\u7D9A\u30C7\u30FC\u30BF\u3068\u3057\u3066\u89E3\u91C8\u3067\u304D\u308C\u3070\u9023\u7D9A\u5165\u529B\u3001\u3067\u304D\u306A\u3051\u308C\u3070\u30B3\u30D4\u30FC",
  "m.filtered_0_click_to_change_it": "\u30D5\u30A3\u30EB\u30BF\u30FC\u4E2D\uFF1A{0}\u3002\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u5909\u66F4",
  "m.filter_this_column_2": "\u3053\u306E\u5217\u3092\u30D5\u30A3\u30EB\u30BF\u30FC",
  "m.pick_a_value_for_this_cell": "\u3053\u306E\u30BB\u30EB\u306E\u5024\u3092\u9078\u629E",
  "m.clear": "\u30AF\u30EA\u30A2",
  "m.power_tables_that_table_has_nothing": "Power Tables Enhanced\uFF1A\u5165\u308C\u66FF\u3048\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.transposed_0_row_1_formulas_were": "\u884C\u5217\u3092\u5165\u308C\u66FF\u3048\u307E\u3057\u305F\uFF1A{0}\u884C\u3002\u6570\u5F0F\u306F\u5024\u306B\u56FA\u5B9A\u3055\u308C\u307E\u3057\u305F\u3002",
  "m.0_duplicate_row_1_removed": "{0}\u4EF6\u306E\u91CD\u8907\u884C\u3092\u524A\u9664\u3057\u307E\u3057\u305F\u3002",
  "m.no_duplicate_rows_on_those_columns": "\u6307\u5B9A\u3057\u305F\u5217\u306B\u91CD\u8907\u884C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.split_into_0_columns_1_cell": "{0}\u5217\u306B\u5206\u5272\u3057\u307E\u3057\u305F\uFF08\u5206\u5272\u5BFE\u8C61\u306E\u30BB\u30EB\uFF1A{1}\u4EF6\uFF09\u3002",
  "m.power_tables_nothing_in_that_column": "Power Tables Enhanced\uFF1A\u305D\u306E\u5217\u306B\u6307\u5B9A\u306E\u533A\u5207\u308A\u6587\u5B57\u3092\u542B\u3080\u30BB\u30EB\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.0_cell_1_changed": "{0}\u4EF6\u306E\u30BB\u30EB\u3092\u5909\u66F4\u3057\u307E\u3057\u305F\u3002",
  "m.nothing_in_this_table_matched": "\u3053\u306E\u8868\u306B\u4E00\u81F4\u3059\u308B\u9805\u76EE\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.power_tables_a_summary_needs_a": "Power Tables Enhanced\uFF1A\u96C6\u8A08\u306B\u306F2\u5217\u4EE5\u4E0A\u306E\u8868\u304C\u5FC5\u8981\u3067\u3059\u3002",
  "m.power_tables_nothing_to_summarize_in": "Power Tables Enhanced\uFF1A\u96C6\u8A08\u3059\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.summary_inserted_0_group_1": "\u96C6\u8A08\u8868\u3092\u633F\u5165\u3057\u307E\u3057\u305F\uFF1A{0}\u30B0\u30EB\u30FC\u30D7\u3002",
  "m.0_value_1_on_this_column": "\u3053\u306E\u5217\u306E\u30EA\u30B9\u30C8\u306B{0}\u4EF6\u306E\u5024\u304C\u3042\u308A\u307E\u3059\u3002",
  "m.list_removed_from_this_column": "\u3053\u306E\u5217\u306E\u30EA\u30B9\u30C8\u3092\u524A\u9664\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_turn_autofilter_on_for": "Power Tables Enhanced\uFF1A\u5148\u306B\u3053\u306E\u8868\u306E\u30AA\u30FC\u30C8\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u30D1\u30CD\u30EB\u306E\u300C\u8868\u793A\u300D\u307E\u305F\u306F\u8A2D\u5B9A\uFF09\u3002",
  "m.0_column_filter_1_cleared": "{0}\u5217\u306E\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u89E3\u9664\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_no_filters_on_this": "Power Tables Enhanced\uFF1A\u3053\u306E\u8868\u306B\u306F\u30D5\u30A3\u30EB\u30BF\u30FC\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.sort_a_z": "\u6607\u9806\u3067\u4E26\u3079\u66FF\u3048",
  "m.sort_z_a": "\u964D\u9806\u3067\u4E26\u3079\u66FF\u3048",
  "m.filter_by_value": "\u5024\u3067\u30D5\u30A3\u30EB\u30BF\u30FC",
  "m.contains": "\u3092\u542B\u3080",
  "m.begins_with_2": "\u3067\u59CB\u307E\u308B",
  "m.ends_with_2": "\u3067\u7D42\u308F\u308B",
  "m.equals": "\u3068\u7B49\u3057\u3044",
  "m.greater_than_2": "\u3088\u308A\u5927\u304D\u3044",
  "m.less_than_2": "\u3088\u308A\u5C0F\u3055\u3044",
  "m.is_empty_2": "\u7A7A\u767D",
  "m.is_not_empty_2": "\u7A7A\u767D\u4EE5\u5916",
  "m.value": "\u5024",
  "m.search_values": "\u5024\u3092\u691C\u7D22",
  "m.select_all": "\uFF08\u3059\u3079\u3066\u9078\u629E\uFF09",
  "m.cancel": "\u30AD\u30E3\u30F3\u30BB\u30EB",
  "m.edit_link": "\u30EA\u30F3\u30AF\u3092\u7DE8\u96C6\u2026",
  "m.paste_into_one_cell": "1\u3064\u306E\u30BB\u30EB\u306B\u8CBC\u308A\u4ED8\u3051",
  "m.paste_special": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051",
  "m.insert": "\u633F\u5165",
  "m.row_above": "\u4E0A\u306B\u884C",
  "m.row_below": "\u4E0B\u306B\u884C",
  "m.column_left": "\u5DE6\u306B\u5217",
  "m.column_right": "\u53F3\u306B\u5217",
  "m.totals_row": "\u96C6\u8A08\u884C",
  "m.row": "\u884C",
  "m.column": "\u5217",
  "m.fill": "\u30D5\u30A3\u30EB",
  "m.down": "\u4E0B\u65B9\u5411",
  "m.right": "\u53F3\u65B9\u5411",
  "m.filter": "\u30D5\u30A3\u30EB\u30BF\u30FC",
  "m.filter_by_this_cell_s_value": "\u3053\u306E\u30BB\u30EB\u306E\u5024\u3067\u30D5\u30A3\u30EB\u30BF\u30FC",
  "m.filter_column": "\u5217\u3092\u30D5\u30A3\u30EB\u30BF\u30FC\u2026",
  "m.clear_filters": "\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u89E3\u9664",
  "m.sort": "\u4E26\u3079\u66FF\u3048",
  "m.format": "\u66F8\u5F0F",
  "m.more_number_formats": "\u305D\u306E\u4ED6\u306E\u8868\u793A\u5F62\u5F0F\u2026",
  "m.color_rules": "\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u2026",
  "m.view": "\u8868\u793A",
  "m.table": "\u8868",
  "m.prettify_table": "\u8868\u3092\u6574\u5F62",
  "m.reset_column_width": "\u5217\u5E45\u3092\u30EA\u30BB\u30C3\u30C8",
  "m.copy_as_csv": "CSV \u3068\u3057\u3066\u30B3\u30D4\u30FC",
  "m.edit_value_formula": "\u5024 / \u6570\u5F0F\u3092\u7DE8\u96C6\u2026",
  "m.filtering_0_by_1": "{0} \u3092 {1} \u3067\u30D5\u30A3\u30EB\u30BF\u30FC\u4E2D\u3002",
  "m.power_tables_that_s_the_divider": "Power Tables Enhanced\uFF1A\u305D\u3053\u306F\u533A\u5207\u308A\u884C\u3067\u3059\uFF08\u30C7\u30FC\u30BF\u884C\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u79FB\u52D5\u3057\u3066\u304F\u3060\u3055\u3044\uFF09\u3002",
  "m.power_tables_click_a_table_cell": "Power Tables Enhanced\uFF1A\u5148\u306B\u8868\u306E\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\uFF08\u95B2\u89A7\u30E2\u30FC\u30C9\uFF09\u3059\u308B\u304B\u3001\u30BB\u30EB\u5185\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u3044\u3066\uFF08\u7DE8\u96C6\u30E2\u30FC\u30C9\uFF09\u304F\u3060\u3055\u3044\u3002",
  "m.0_cells_selected_1_2": "{0}\u30BB\u30EB\u3092\u9078\u629E\uFF08{1} \xD7 {2}\uFF09",
  "m.column_0_row_1_1_1": "\u5217 {0} \xB7 \u884C {1}\uFF081 \xD7 1 \u30BB\u30EB\uFF09",
  "m.format_painter_locked_on_every_cell": "\u66F8\u5F0F\u306E\u30B3\u30D4\u30FC\u3092\u56FA\u5B9A\u3057\u307E\u3057\u305F\u3002\u30AF\u30EA\u30C3\u30AF\u3057\u305F\u30BB\u30EB\u3059\u3079\u3066\u306B\u66F8\u5F0F\u3092\u9069\u7528\u3057\u307E\u3059\u3002Esc \u307E\u305F\u306F\u30D6\u30E9\u30B7\u3067\u7D42\u4E86\u3057\u307E\u3059\u3002",
  "m.format_painter_off": "\u66F8\u5F0F\u306E\u30B3\u30D4\u30FC\u3092\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002",
  "m.format_painter_on_holding_no_formatting": "\u66F8\u5F0F\u306E\u30B3\u30D4\u30FC\uFF1A\u66F8\u5F0F\u306A\u3057\u3002\u30AF\u30EA\u30C3\u30AF\u3057\u305F\u30BB\u30EB\u306E\u66F8\u5F0F\u3092\u6D88\u53BB\u3057\u307E\u3059\u3002\u30D6\u30E9\u30B7\u3092\u3082\u3046\u4E00\u5EA6\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u9023\u7D9A\u3067\u9069\u7528\u3057\u307E\u3059\u3002",
  "m.format_painter_on_click_a_cell": "\u66F8\u5F0F\u306E\u30B3\u30D4\u30FC\uFF1A\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u9069\u7528\u3057\u307E\u3059\u3002\u30D6\u30E9\u30B7\u3092\u3082\u3046\u4E00\u5EA6\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u9023\u7D9A\u3067\u9069\u7528\u3057\u307E\u3059\u3002",
  "m.link_removed_the_text_stays": "\u30EA\u30F3\u30AF\u3092\u89E3\u9664\u3057\u307E\u3057\u305F\uFF08\u6587\u5B57\u5217\u306F\u6B8B\u308A\u307E\u3059\uFF09\u3002",
  "m.power_tables_put_some_text_in": "Power Tables Enhanced\uFF1A\u5148\u306B\u30BB\u30EB\u306B\u6587\u5B57\u3092\u5165\u529B\u3057\u3066\u304B\u3089\u30EA\u30F3\u30AF\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.aligned_0_table_line_s": "{0}\u884C\u3092\u6574\u5F62\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_the_table_is_already": "Power Tables Enhanced\uFF1A\u8868\u306F\u3059\u3067\u306B\u6574\u5F62\u6E08\u307F\u3067\u3059\u3002",
  "m.power_tables_phones_ignore_stored_column": "Power Tables Enhanced\uFF1A\u30B9\u30DE\u30FC\u30C8\u30D5\u30A9\u30F3\u3067\u306F\u4FDD\u5B58\u3055\u308C\u305F\u5217\u5E45\u3092\u7121\u8996\u3057\u3066\u6298\u308A\u8FD4\u3057\u8868\u793A\u3057\u307E\u3059\u3002\u81EA\u52D5\u8ABF\u6574\u306F\u5927\u304D\u306A\u753B\u9762\u3067\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.power_tables_auto_fit_needs_the": "Power Tables Enhanced\uFF1A\u81EA\u52D5\u8ABF\u6574\u306B\u306F\u63CF\u753B\u6E08\u307F\u306E\u8868\u304C\u5FC5\u8981\u3067\u3059\u3002\u30E9\u30A4\u30D6\u30D7\u30EC\u30D3\u30E5\u30FC\u307E\u305F\u306F\u95B2\u89A7\u30E2\u30FC\u30C9\u3067\u8868\u793A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.auto_fit_0_column_1_sized": "\u5217\u5E45\u306E\u81EA\u52D5\u8ABF\u6574\uFF1A{0}\u5217\u3092\u8ABF\u6574\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_the_columns_already_fit": "Power Tables Enhanced\uFF1A\u5217\u5E45\u306F\u3059\u3067\u306B\u5185\u5BB9\u306B\u5408\u3063\u3066\u3044\u307E\u3059\u3002",
  "m.erase": "\u6D88\u53BB",
  "m.draw_grid": "\u683C\u5B50\u3092\u63CF\u753B",
  "m.draw_border": "\u7F6B\u7DDA\u3092\u63CF\u753B",
  "m.border_pen_off": "\u7F6B\u7DDA\u30DA\u30F3\u3092\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002",
  "m.line_color": "\u7DDA\u306E\u8272",
  "m.default": "\u65E2\u5B9A",
  "m.line_style": "\u7DDA\u306E\u30B9\u30BF\u30A4\u30EB",
  "m.thin": "\u7D30\u7DDA",
  "m.thick": "\u592A\u7DDA",
  "m.double": "\u4E8C\u91CD\u7DDA",
  "m.dashed": "\u7834\u7DDA",
  "m.dotted": "\u70B9\u7DDA",
  "m.borders": "\u7F6B\u7DDA",
  "m.bottom_border": "\u4E0B\u7F6B\u7DDA",
  "m.top_border": "\u4E0A\u7F6B\u7DDA",
  "m.left_border": "\u5DE6\u7F6B\u7DDA",
  "m.right_border": "\u53F3\u7F6B\u7DDA",
  "m.no_border": "\u67A0\u306A\u3057",
  "m.all_borders": "\u683C\u5B50",
  "m.outside_borders_0": "\u5916\u67A0\uFF08{0}\uFF09",
  "m.thick_outside_borders_0": "\u592A\u3044\u5916\u67A0\uFF08{0}\uFF09",
  "m.stacked": "\u7D44\u307F\u5408\u308F\u305B",
  "m.thick_bottom_border": "\u4E0B\u592A\u7F6B\u7DDA",
  "m.double_bottom_border": "\u4E0B\u4E8C\u91CD\u7F6B\u7DDA",
  "m.top_and_bottom_border": "\u4E0A\u4E0B\u7F6B\u7DDA",
  "m.top_and_thick_bottom_border": "\u4E0A\u7F6B\u7DDA + \u4E0B\u592A\u7F6B\u7DDA",
  "m.top_and_double_bottom_border": "\u4E0A\u7F6B\u7DDA + \u4E0B\u4E8C\u91CD\u7F6B\u7DDA",
  "m.draw_borders": "\u7F6B\u7DDA\u306E\u4F5C\u6210",
  "m.draw_border_grid": "\u7F6B\u7DDA\u30B0\u30EA\u30C3\u30C9\u306E\u4F5C\u6210",
  "m.erase_border": "\u7F6B\u7DDA\u306E\u524A\u9664",
  "m.line_color_0": "\u7DDA\u306E\u8272\uFF1A{0}",
  "m.line_style_0": "\u7DDA\u306E\u30B9\u30BF\u30A4\u30EB\uFF1A{0}",
  "m.rule_matched_0_cell_s_in": "\u30EB\u30FC\u30EB\u306B\u4E00\u81F4\u3057\u305F\u30BB\u30EB\uFF1A{0}\u4EF6\u3002",
  "m.0_live_rule_1_active_on": "\u3053\u306E\u5217\u3067{0}\u4EF6\u306E\u30EB\u30FC\u30EB\u304C\u6709\u52B9\u3067\u3059\u3002",
  "m.live_rules_removed_colors_already_painted": "\u30EB\u30FC\u30EB\u3092\u524A\u9664\u3057\u307E\u3057\u305F\u3002\u3059\u3067\u306B\u5857\u3089\u308C\u305F\u8272\u306F\u305D\u306E\u307E\u307E\u6B8B\u308A\u307E\u3059\u3002",
  "m.power_tables_no_table_found": "Power Tables Enhanced\uFF1A\u8868\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
  "m.table_copied_to_the_clipboard_as": "\u8868\u3092 CSV \u3068\u3057\u3066\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_the_clipboard_is_empty": "Power Tables Enhanced\uFF1A\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u304C\u7A7A\u3067\u3059\u3002",
  "m.totals_row_added_with_0_live": "\u96C6\u8A08\u884C\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF08\u81EA\u52D5\u5408\u8A08\uFF1A{0}\u4EF6\uFF09\u3002",
  "m.power_tables_the_table_already_has": "Power Tables Enhanced\uFF1A\u3059\u3067\u306B\u5217\u306E\u96C6\u8A08\u304C\u3042\u308B\u304B\u3001\u96C6\u8A08\u3067\u304D\u308B\u6570\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.power_tables_nothing_to_import": "Power Tables Enhanced\uFF1A\u30A4\u30F3\u30DD\u30FC\u30C8\u3059\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.imported_0_row_s": "{0}\u884C\u3092\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_open_a_note_in_2": "Power Tables Enhanced\uFF1A\u5148\u306B\u30CE\u30FC\u30C8\u3092\u7DE8\u96C6\u30E2\u30FC\u30C9\u3067\u958B\u304F\uFF08\u307E\u305F\u306F\u8868\u306E\u30BB\u30EB\u3092\u9078\u629E\u3059\u308B\uFF09\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002",
  "m.inserted_a_table_with_0_data": "{0}\u884C\u306E\u30C7\u30FC\u30BF\u3092\u542B\u3080\u8868\u3092\u633F\u5165\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_include_an_empty_cell": "Power Tables Enhanced\uFF1A\u7D50\u679C\u3092\u5165\u308C\u308B\u7A7A\u767D\u30BB\u30EB\u3092\u9078\u629E\u7BC4\u56F2\u306B\u542B\u3081\u308B\uFF08\u307E\u305F\u306F\u9078\u629E\u7BC4\u56F2\u306E\u76F4\u4E0B\u3092\u7A7A\u3051\u3066\u304A\u304F\uFF09\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002",
  "m.power_tables_no_numbers_in_the": "Power Tables Enhanced\uFF1A\u9078\u629E\u3057\u305F\u30BB\u30EB\u306B\u6570\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.0_written_as_the_live_formula": "{0} \u3092\u6570\u5F0F ={1}({2}) \u3068\u3057\u3066\u5165\u529B\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_select_the_cells_to": "Power Tables Enhanced\uFF1A\u30D5\u30A3\u30EB\u3059\u308B\u30BB\u30EB\u3092\u9078\u629E\u3059\u308B\u304B\u3001\u4E0A\u306B\u884C\u304C\u3042\u308B\u30BB\u30EB\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.power_tables_select_the_cells_to_2": "Power Tables Enhanced\uFF1A\u30D5\u30A3\u30EB\u3059\u308B\u30BB\u30EB\u3092\u9078\u629E\u3059\u308B\u304B\u3001\u5DE6\u306B\u5217\u304C\u3042\u308B\u30BB\u30EB\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.power_tables_nothing_to_fill_those": "Power Tables Enhanced\uFF1A\u30D5\u30A3\u30EB\u3059\u308B\u5FC5\u8981\u306F\u3042\u308A\u307E\u305B\u3093\uFF08\u3059\u3067\u306B\u540C\u3058\u5185\u5BB9\u3067\u3059\uFF09\u3002",
  "m.filled_0_cell_1_2": "{0}\u30BB\u30EB\u3092\u30D5\u30A3\u30EB\u3057\u307E\u3057\u305F\uFF08{2}\uFF09\u3002",
  "m.power_tables_open_the_note_in": "Power Tables Enhanced\uFF1A\u30BB\u30EB\u3092\u30B3\u30D4\u30FC\u3059\u308B\u306B\u306F\u30CE\u30FC\u30C8\u3092\u7DE8\u96C6\u30E2\u30FC\u30C9\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.0_cell_1_cut_they_clear": "{0}\u30BB\u30EB\u3092\u5207\u308A\u53D6\u308A\u307E\u3057\u305F\u3002\u8CBC\u308A\u4ED8\u3051\u304C\u5B8C\u4E86\u3059\u308B\u3068\u5143\u306E\u4F4D\u7F6E\u306F\u30AF\u30EA\u30A2\u3055\u308C\u307E\u3059\u3002",
  "m.0_cell_1_copied": "{0}\u30BB\u30EB\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002",
  "m.power_tables_nothing_to_paste_copy": "Power Tables Enhanced\uFF1A\u8CBC\u308A\u4ED8\u3051\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u5148\u306B\u30BB\u30EB\u3092\u30B3\u30D4\u30FC\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.pasted_0_cell_1": "{0}\u30BB\u30EB\u3092\u8CBC\u308A\u4ED8\u3051\u307E\u3057\u305F",
  "m.0_row_1_added": "{0}\u884C\u3092\u8FFD\u52A0",
  "m.source_cleared": "\u5143\u306E\u4F4D\u7F6E\u3092\u30AF\u30EA\u30A2",
  "m.cut_left_in_place_it_came": "\u5207\u308A\u53D6\u308A\u5143\u306F\u5225\u306E\u30CE\u30FC\u30C8\u306E\u305F\u3081\u6B8B\u3057\u307E\u3057\u305F",
  "m.0_past_the_last_column_dropped": "\u6700\u7D42\u5217\u3092\u8D85\u3048\u305F{0}\u4EF6\u306F\u7834\u68C4",
  "m.power_tables_nothing_to_paste": "Power Tables Enhanced\uFF1A\u8CBC\u308A\u4ED8\u3051\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.pasted_into_0_cell_1": "{0}\u30BB\u30EB\u306B\u8CBC\u308A\u4ED8\u3051\u307E\u3057\u305F",
  "m.live_calc_removed_the_value_stays": "\u81EA\u52D5\u8A08\u7B97\u3092\u89E3\u9664\u3057\u307E\u3057\u305F\u3002\u5024\u306F\u901A\u5E38\u306E\u6587\u5B57\u5217\u3068\u3057\u3066\u6B8B\u308A\u307E\u3059\u3002",
  "m.power_tables_no_numbers_found_in": "Power Tables Enhanced\uFF1A\u305D\u306E{0}\u306B\u6570\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.live_0_1_2_auto_updates": "\u03A3 \u81EA\u52D5 {0} {1}\uFF1A{2}\uFF08\u8868\u306E\u5909\u66F4\u6642\u306B\u81EA\u52D5\u66F4\u65B0\uFF09",
  "m.power_tables_that_cell_isn_t": "Power Tables Enhanced\uFF1A\u305D\u306E\u30BB\u30EB\u306F\u81EA\u52D5\u8A08\u7B97\u30BB\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.sorted_0_row_1_by_that": "{0}\u884C\u3092\u4E26\u3079\u66FF\u3048\u307E\u3057\u305F\uFF08{2}\uFF09\u3002",
  "m.power_tables_nothing_to_sort_in": "Power Tables Enhanced\uFF1A\u4E26\u3079\u66FF\u3048\u308B\u5185\u5BB9\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.cell": "\u30BB\u30EB",
  "m.prettify": "\u6574\u5F62",
  "m.auto_fit_columns": "\u5217\u5E45\u3092\u81EA\u52D5\u8ABF\u6574",
  "m.data": "\u30C7\u30FC\u30BF",
  "m.data_validation": "\u5165\u529B\u898F\u5247\u2026",
  "m.summarize": "\u96C6\u8A08\u2026",
  "m.remove_duplicates": "\u91CD\u8907\u306E\u524A\u9664\u2026",
  "m.find_and_replace": "\u691C\u7D22\u3068\u7F6E\u63DB\u2026",
  "m.paste_special_2": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\u2026",
  "m.import": "\u30A4\u30F3\u30DD\u30FC\u30C8\u2026",
  "m.paste_rows": "\u884C\u3092\u8CBC\u308A\u4ED8\u3051",
  "m.clear_colors_table": "\u8272\u3092\u30AF\u30EA\u30A2\uFF08\u8868\u5168\u4F53\uFF09",
  "m.clear_values": "\u5024\u3092\u30AF\u30EA\u30A2",
  "m.this_table": "\u3053\u306E\u8868",
  "m.reference_guides": "\u884C\u756A\u53F7\u30FB\u5217\u8A18\u53F7",
  "m.striped_rows": "\u7E1E\u6A21\u69D8",
  "m.compact_rows": "\u884C\u9593\u3092\u8A70\u3081\u308B",
  "m.header_fill": "\u898B\u51FA\u3057\u884C\u306E\u5857\u308A\u3064\u3076\u3057",
  "m.sticky_header": "\u898B\u51FA\u3057\u884C\u306E\u56FA\u5B9A",
  "m.0_set_on_this_table": "{0}\uFF08\u3053\u306E\u8868\u306B\u8A2D\u5B9A\uFF09",
  "m.sum": "\u5408\u8A08",
  "m.average": "\u5E73\u5747",
  "m.count_numbers": "\u6570\u5024\u306E\u500B\u6570",
  "m.max": "\u6700\u5927\u5024",
  "m.min": "\u6700\u5C0F\u5024",
  "m.across_the_row": "\u884C\u65B9\u5411\u2026",
  "m.more_functions": "\u305D\u306E\u4ED6\u306E\u95A2\u6570\u2026",
  "m.number_format": "\u8868\u793A\u5F62\u5F0F",
  "m.general": "\u6A19\u6E96",
  "m.number": "\u6570\u5024",
  "m.currency": "\u901A\u8CA8",
  "m.accounting": "\u4F1A\u8A08",
  "m.short_date": "\u77ED\u3044\u65E5\u4ED8\u5F62\u5F0F",
  "m.long_date": "\u9577\u3044\u65E5\u4ED8\u5F62\u5F0F",
  "m.time": "\u6642\u523B",
  "m.percentage": "\u30D1\u30FC\u30BB\u30F3\u30C6\u30FC\u30B8",
  "m.count": "\u500B\u6570",
  "m.freeze_value_remove_live_calc": "\u5024\u306B\u56FA\u5B9A\uFF08\u81EA\u52D5\u8A08\u7B97\u3092\u89E3\u9664\uFF09",
  "m.sort_ascending_small_large_a_z": "\u6607\u9806\uFF08\u5C0F \u2192 \u5927\u3001A \u2192 Z\uFF09",
  "m.sort_descending_large_small_z_a": "\u964D\u9806\uFF08\u5927 \u2192 \u5C0F\u3001Z \u2192 A\uFF09",
  "m.power_tables_couldn_t_find_file": "Power Tables Enhanced\uFF1A\u30D5\u30A1\u30A4\u30EB\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\uFF1A",
  "m.power_tables_couldn_t_locate_that": "Power Tables Enhanced\uFF1A\u30BB\u30EB\u306E\u4F4D\u7F6E\u3092\u7279\u5B9A\u3067\u304D\u307E\u305B\u3093\u3002\u30CE\u30FC\u30C8\u304C\u5909\u66F4\u3055\u308C\u305F\u305F\u3081\u3001\u3082\u3046\u4E00\u5EA6\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.align_column_left": "\u5217\u3092\u5DE6\u63C3\u3048",
  "m.align_column_center": "\u5217\u3092\u4E2D\u592E\u63C3\u3048",
  "m.align_column_right": "\u5217\u3092\u53F3\u63C3\u3048",
  "m.sum_0_avg_1_count_2": "\u5408\u8A08 {0}   \xB7   \u5E73\u5747 {1}   \xB7   \u500B\u6570 {2}",
  "m.power_tables_settings": "Power Tables Enhanced \u306E\u8A2D\u5B9A",
  "m.click_a_table_cell_to_begin": "\u8868\u306E\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u958B\u59CB",
  "m.value_or_sum_b2_b4": "\u5024 \u307E\u305F\u306F =SUM(B2:B4)",
  "m.text": "\u6587\u5B57",
  "m.undo": "\u5143\u306B\u623B\u3059",
  "m.redo": "\u3084\u308A\u76F4\u3057",
  "m.what_the_buttons_after_this_act": "\u4EE5\u964D\u306E\u30DC\u30BF\u30F3\u306E\u9069\u7528\u7BC4\u56F2\uFF1A\u9078\u629E\u30BB\u30EB\u3001\u305D\u306E\u884C\u5168\u4F53\u3001\u307E\u305F\u306F\u305D\u306E\u5217\u5168\u4F53",
  "m.bold_shift_row_ctrl_column": "\u592A\u5B57\uFF08Shift\uFF1A\u884C \xB7 Ctrl\uFF1A\u5217\uFF09",
  "m.italic_shift_row_ctrl_column": "\u659C\u4F53\uFF08Shift\uFF1A\u884C \xB7 Ctrl\uFF1A\u5217\uFF09",
  "m.strikethrough_shift_row_ctrl_column": "\u53D6\u308A\u6D88\u3057\u7DDA\uFF08Shift\uFF1A\u884C \xB7 Ctrl\uFF1A\u5217\uFF09",
  "m.column_alignment": "\u5217\u306E\u914D\u7F6E",
  "m.borders_follows_apply_to": "\u7F6B\u7DDA\uFF08\u9069\u7528\u7BC4\u56F2\u306B\u5F93\u3046\uFF09",
  "m.checkbox_adds_removes_on_the_cell": "\u30C1\u30A7\u30C3\u30AF\u30DC\u30C3\u30AF\u30B9\uFF1A\u30BB\u30EB\u306B [ ] \u3092\u8FFD\u52A0/\u524A\u9664\uFF08\u9069\u7528\u7BC4\u56F2\u306B\u5F93\u3046\uFF09\u3002\u95B2\u89A7\u30E2\u30FC\u30C9\u3067\u30C1\u30A7\u30C3\u30AF\u3067\u304D\u307E\u3059",
  "m.highlight_with_the_last_highlight_color": "\u76F4\u524D\u306E\u30CF\u30A4\u30E9\u30A4\u30C8\u8272\u3067\u30CF\u30A4\u30E9\u30A4\u30C8\uFF08\u9069\u7528\u7BC4\u56F2\u306B\u5F93\u3046\uFF09",
  "m.format_painter_copies_colors_highlight_borders": "\u66F8\u5F0F\u306E\u30B3\u30D4\u30FC/\u8CBC\u308A\u4ED8\u3051\uFF1A\u8272\u3001\u30CF\u30A4\u30E9\u30A4\u30C8\u3001\u7F6B\u7DDA\u3001\u8868\u793A\u5F62\u5F0F\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3059\u3002\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u9069\u7528\u3001\u30D6\u30E9\u30B7\u3092\u518D\u5EA6\u30AF\u30EA\u30C3\u30AF\u3067\u9023\u7D9A\u9069\u7528\u3001Esc \u3067\u7D42\u4E86\u3002\u66F8\u5F0F\u306E\u306A\u3044\u30BB\u30EB\u3092\u30B3\u30D4\u30FC\u3059\u308B\u3068\u66F8\u5F0F\u3092\u6D88\u53BB\u3057\u307E\u3059\u3002",
  "m.wrap_the_cell_s_text_in": "\u30BB\u30EB\u306E\u6587\u5B57\u5217\u3092\u30EA\u30F3\u30AF\u306B\u3059\u308B\u3001\u307E\u305F\u306F\u65E2\u5B58\u306E\u30EA\u30F3\u30AF\u3092\u7DE8\u96C6",
  "m.apply_to": "\u9069\u7528\u7BC4\u56F2",
  "m.act_on_just_the_targeted_cell": "\u9078\u629E\u4E2D\u306E\u30BB\u30EB\u3060\u3051\u306B\u9069\u7528",
  "m.colors_text_styles_number_formats_and": "\u8272\u30FB\u6587\u5B57\u30B9\u30BF\u30A4\u30EB\u30FB\u8868\u793A\u5F62\u5F0F\u30FB\u5024\u306E\u30AF\u30EA\u30A2\u3092\u884C\u5168\u4F53\u306B\u9069\u7528",
  "m.colors_text_styles_number_formats_and_2": "\u8272\u30FB\u6587\u5B57\u30B9\u30BF\u30A4\u30EB\u30FB\u8868\u793A\u5F62\u5F0F\u30FB\u5024\u306E\u30AF\u30EA\u30A2\u3092\u5217\u5168\u4F53\u306B\u9069\u7528",
  "m.colors": "\u8272",
  "m.highlight": "\u30CF\u30A4\u30E9\u30A4\u30C8",
  "m.no_color": "\u8272\u306A\u3057",
  "m.more_colors": "\u305D\u306E\u4ED6\u306E\u8272\u2026",
  "m.numbers": "\u6570\u5024",
  "m.sum_the_selection_or_the_column": "\u9078\u629E\u7BC4\u56F2\u307E\u305F\u306F\u5217\u3092\u5408\u8A08\uFF08\u77E2\u5370\u304B\u3089\u5E73\u5747\u30FB\u500B\u6570\u30FB\u6700\u5927\u5024\u30FB\u6700\u5C0F\u5024\uFF09",
  "m.number_currency_accounting_date_time_and": "\u6570\u5024\u30FB\u901A\u8CA8\u30FB\u4F1A\u8A08\u30FB\u65E5\u4ED8\u30FB\u6642\u523B\u30FB\u30D1\u30FC\u30BB\u30F3\u30C8\uFF08\u3053\u306E\u30BB\u30EB\u3067\u30D7\u30EC\u30D3\u30E5\u30FC\uFF09",
  "m.rows_columns_totals_sorting_and_tidying": "\u884C\u30FB\u5217\u30FB\u96C6\u8A08\u30FB\u4E26\u3079\u66FF\u3048\u30FB\u6574\u5F62",
  "m.fill_import_paste_csv_color_rules": "\u30D5\u30A3\u30EB\u30FB\u30A4\u30F3\u30DD\u30FC\u30C8\u30FB\u8CBC\u308A\u4ED8\u3051\u30FBCSV\u30FB\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u30FB\u30AF\u30EA\u30A2",
  "m.how_this_table_looks_guides_stripes": "\u3053\u306E\u8868\u306E\u898B\u305F\u76EE\uFF1A\u884C\u756A\u53F7\u30FB\u7E1E\u6A21\u69D8\u30FB\u884C\u9593\u30FB\u898B\u51FA\u3057\u30FB\u56FA\u5B9A\u30FB\u30D5\u30A3\u30EB\u30BF\u30FC",
  "m.sort_rows_by_the_targeted_column": "\u9078\u629E\u5217\u3067\u884C\u3092\u6607\u9806\u306B\u4E26\u3079\u66FF\u3048",
  "m.sort_rows_by_the_targeted_column_2": "\u9078\u629E\u5217\u3067\u884C\u3092\u964D\u9806\u306B\u4E26\u3079\u66FF\u3048",
  "m.copy_the_top_of_the_selection": "\u9078\u629E\u7BC4\u56F2\u306E\u5148\u982D\u3092\u4E0B\u65B9\u5411\u3078\u30B3\u30D4\u30FC\uFF08\u53C2\u7167\u3092\u8ABF\u6574\u3001Excel \u306E Ctrl+D\uFF09",
  "m.fill_2": "\u30D5\u30A3\u30EB \u2192",
  "m.copy_the_left_of_the_selection": "\u9078\u629E\u7BC4\u56F2\u306E\u5DE6\u7AEF\u3092\u53F3\u65B9\u5411\u3078\u30B3\u30D4\u30FC\uFF08\u53C2\u7167\u3092\u8ABF\u6574\uFF09",
  "m.copy": "\u30B3\u30D4\u30FC",
  "m.copy_the_selected_cells_formulas_and": "\u9078\u629E\u30BB\u30EB\u3092\u6570\u5F0F\u30FB\u66F8\u5F0F\u3054\u3068\u30B3\u30D4\u30FC",
  "m.cut": "\u5207\u308A\u53D6\u308A",
  "m.cut_the_selected_cells_they_clear": "\u9078\u629E\u30BB\u30EB\u3092\u5207\u308A\u53D6\u308A\uFF08\u8CBC\u308A\u4ED8\u3051\u6642\u306B\u5143\u306E\u4F4D\u7F6E\u3092\u30AF\u30EA\u30A2\uFF09",
  "m.paste": "\u8CBC\u308A\u4ED8\u3051",
  "m.put_the_copied_block_down_with": "\u30B3\u30D4\u30FC\u3057\u305F\u7BC4\u56F2\u3092\u9078\u629E\u30BB\u30EB\u3092\u5DE6\u4E0A\u3068\u3057\u3066\u8CBC\u308A\u4ED8\u3051",
  "m.paste_2": "\u8CBC\u308A\u4ED8\u3051\u2026",
  "m.paste_special_values_formulas_formats_or": "\u5F62\u5F0F\u3092\u9078\u629E\u3057\u3066\u8CBC\u308A\u4ED8\u3051\uFF1A\u5024\u30FB\u6570\u5F0F\u30FB\u66F8\u5F0F\u30FB\u884C\u5217\u306E\u5165\u308C\u66FF\u3048",
  "m.paste_1_cell": "1\u30BB\u30EB\u306B\u8CBC\u308A\u4ED8\u3051",
  "m.paste_the_clipboard_into_the_targeted": "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306E\u5185\u5BB9\u3092\u9078\u629E\u30BB\u30EB1\u3064\u306B\u8CBC\u308A\u4ED8\u3051\uFF08\u592A\u5B57\u30FB\u30EA\u30B9\u30C8\u30FB\u30B3\u30FC\u30C9\u30FB\u6539\u884C\u3092\u4FDD\u6301\uFF09",
  "m.paste_csv_or_excel_data_into": "CSV \u307E\u305F\u306F Excel \u306E\u30C7\u30FC\u30BF\u3092\u3053\u306E\u8868\u306B\u8CBC\u308A\u4ED8\u3051",
  "m.append_rows": "\u884C\u3092\u8FFD\u52A0",
  "m.add_the_clipboard_s_rows_to": "\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306E\u884C\u3092\u8868\u306E\u672B\u5C3E\u306B\u8FFD\u52A0\uFF08Excel\u3001Sheets\u3001CSV\uFF09",
  "m.append_a_total_row_with_a": "\u6570\u5024\u5217\u3054\u3068\u306B\u81EA\u52D5\u5408\u8A08\u3092\u6301\u3064\u5408\u8A08\u884C\u3092\u8FFD\u52A0",
  "m.copy_csv": "CSV \u3092\u30B3\u30D4\u30FC",
  "m.copy_the_table_to_the_clipboard": "\u8868\u3092 CSV \u3068\u3057\u3066\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC",
  "m.rules": "\u30EB\u30FC\u30EB\u2026",
  "m.conditional_color_rule_for_the_targeted": "\u9078\u629E\u5217\u306E\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F",
  "m.dedupe": "\u91CD\u8907\u524A\u9664\u2026",
  "m.remove_rows_that_repeat_an_earlier": "\u524D\u306E\u884C\u3068\u91CD\u8907\u3059\u308B\u884C\u3092\u524A\u9664",
  "m.replace": "\u7F6E\u63DB\u2026",
  "m.find_and_replace_text_throughout_this": "\u3053\u306E\u8868\u5168\u4F53\u3067\u6587\u5B57\u5217\u3092\u691C\u7D22\u30FB\u7F6E\u63DB",
  "m.group_the_rows_by_one_column": "1\u3064\u306E\u5217\u3067\u884C\u3092\u30B0\u30EB\u30FC\u30D7\u5316\u3057\u3001\u5225\u306E\u5217\u3092\u96C6\u8A08\u3057\u305F\u65B0\u3057\u3044\u8868\u3092\u4F5C\u6210",
  "m.list": "\u30EA\u30B9\u30C8\u2026",
  "m.data_validation_the_values_this_column": "\u5165\u529B\u898F\u5247\uFF1A\u3053\u306E\u5217\u306B\u5165\u529B\u3067\u304D\u308B\u5024",
  "m.re_pad_the_raw_markdown_so": "Markdown \u3092\u6574\u5F62\u3057\u3066\u8868\u306E\u533A\u5207\u308A\u7DDA\u3092\u63C3\u3048\u308B",
  "m.size_every_column_to_its_widest": "\u5404\u5217\u3092\u6700\u3082\u5E45\u306E\u5E83\u3044\u5185\u5BB9\u306B\u5408\u308F\u305B\u308B\uFF08\u3059\u3079\u3066\u306E\u30C7\u30FC\u30BF\u304C\u8868\u793A\u3055\u308C\u308B\u6700\u5C0F\u5E45\uFF09",
  "m.clear_colors": "\u8272\u3092\u30AF\u30EA\u30A2",
  "m.remove_all_colors_from_the_table": "\u8868\u304B\u3089\u3059\u3079\u3066\u306E\u8272\u3092\u524A\u9664",
  "m.clear_cell_contents_shift_row_ctrl": "\u30BB\u30EB\u306E\u5185\u5BB9\u3092\u30AF\u30EA\u30A2\uFF08Shift\uFF1A\u884C\u3001Ctrl\uFF1A\u5217\uFF09",
  "m.guides": "\u884C\u5217\u756A\u53F7",
  "m.column_letters_and_row_numbers_on": "\u3053\u306E\u8868\u306B\u5217\u8A18\u53F7\u3068\u884C\u756A\u53F7\u3092\u8868\u793A\uFF08\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E\u53EF\u80FD\u3001\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.striped": "\u7E1E\u6A21\u69D8",
  "m.tint_alternating_rows_on_this_table": "\u3053\u306E\u8868\u306E1\u884C\u304A\u304D\u306B\u8272\u3092\u4ED8\u3051\u308B\uFF08\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.compact": "\u8A70\u3081\u308B",
  "m.reduce_cell_padding_on_this_table": "\u3053\u306E\u8868\u306E\u30BB\u30EB\u5185\u4F59\u767D\u3092\u5C0F\u3055\u304F\u3059\u308B\uFF08\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.header": "\u898B\u51FA\u3057",
  "m.fill_this_table_s_header_row": "\u3053\u306E\u8868\u306E\u898B\u51FA\u3057\u884C\u3092\u5857\u308A\u3064\u3076\u3059\uFF08\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.sticky": "\u56FA\u5B9A",
  "m.keep_this_table_s_header_row": "\u30B9\u30AF\u30ED\u30FC\u30EB\u6642\u306B\u3053\u306E\u8868\u306E\u898B\u51FA\u3057\u884C\u3092\u56FA\u5B9A\uFF08\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.filter_buttons_on_this_table_s": "\u3053\u306E\u8868\u306E\u898B\u51FA\u3057\u306B\u30D5\u30A3\u30EB\u30BF\u30FC\u30DC\u30BF\u30F3\u3092\u8868\u793A\uFF08\u5168\u4F53\u8A2D\u5B9A\u3088\u308A\u512A\u5148\uFF09",
  "m.apply_to_sets_the_scope_for": "\u300C\u9069\u7528\u7BC4\u56F2\u300D\u3067\u8272\u30FB\u6587\u5B57\u30B9\u30BF\u30A4\u30EB\u30FB\u8868\u793A\u5F62\u5F0F\u30FB\u5024\u306E\u30AF\u30EA\u30A2\u306E\u5BFE\u8C61\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u30AF\u30EA\u30C3\u30AF\u6642\u306B Shift\uFF08\u884C\uFF09\u307E\u305F\u306F Ctrl\uFF08\u5217\uFF09\u3092\u62BC\u3059\u3068\u4E00\u6642\u7684\u306B\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002\u884C\u30FB\u5217\u306E\u64CD\u4F5C\u306F\u30BB\u30EB\u306E\u53F3\u30AF\u30EA\u30C3\u30AF\u304B\u3089\u884C\u3048\u307E\u3059\u3002",
  "m.0_shift_row_ctrl_column": "{0}\uFF08Shift\uFF1A\u884C \xB7 Ctrl\uFF1A\u5217\uFF09",
  "m.close_color_picker": "\u30AB\u30E9\u30FC\u30D4\u30C3\u30AB\u30FC\u3092\u9589\u3058\u308B",
  "m.editing_view_targets_the_cell_at": "\u7DE8\u96C6\u30E2\u30FC\u30C9\uFF1A\u30AB\u30FC\u30BD\u30EB\u4F4D\u7F6E\u306E\u30BB\u30EB\u304C\u5BFE\u8C61\u3067\u3059\u3002\u95B2\u89A7\u30E2\u30FC\u30C9\uFF1A\u5148\u306B\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.close": "\u9589\u3058\u308B",
  "m.edit_link_2": "\u30EA\u30F3\u30AF\u3092\u7DE8\u96C6",
  "m.link_this_cell": "\u3053\u306E\u30BB\u30EB\u306B\u30EA\u30F3\u30AF\u3092\u8A2D\u5B9A",
  "m.text_to_display": "\u8868\u793A\u6587\u5B57\u5217",
  "m.what_the_cell_reads": "\u30BB\u30EB\u306B\u8868\u793A\u3059\u308B\u6587\u5B57\u5217",
  "m.address": "\u30A2\u30C9\u30EC\u30B9",
  "m.remove_link": "\u30EA\u30F3\u30AF\u3092\u89E3\u9664",
  "m.save": "\u4FDD\u5B58",
  "m.link": "\u30EA\u30F3\u30AF",
  "m.data_validation_2": "\u5165\u529B\u898F\u5247",
  "m.one_value_per_line_cells_in": "1\u884C\u306B1\u3064\u306E\u5024\u3092\u5165\u529B\u3057\u307E\u3059\u3002\u3053\u306E\u5217\u306E\u30BB\u30EB\u306B\u30D7\u30EB\u30C0\u30A6\u30F3\u304C\u8868\u793A\u3055\u308C\u3001\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E\u3067\u304D\u307E\u3059\u3002",
  "m.values_off_the_list_are_still": "\u30EA\u30B9\u30C8\u5916\u306E\u5024\u3082\u5165\u529B\u3067\u304D\u307E\u3059\uFF08\u30CE\u30FC\u30C8\u304C\u6B63\u3067\u3042\u308A\u3001\u30EA\u30B9\u30C8\u306F\u4FDD\u7BA1\u5EAB\u306E\u5916\u3067\u306F\u9069\u7528\u3055\u308C\u306A\u3044\u305F\u3081\uFF09\u3002",
  "m.todo_doing_done": "\u672A\u7740\u624B\n\u9032\u884C\u4E2D\n\u5B8C\u4E86",
  "m.from_column": "\u5217\u304B\u3089\u53D6\u5F97",
  "m.remove_list": "\u30EA\u30B9\u30C8\u3092\u524A\u9664",
  "m.summarize_table_2": "\u8868\u3092\u96C6\u8A08",
  "m.groups_the_rows_by_one_column": "1\u3064\u306E\u5217\u3067\u884C\u3092\u30B0\u30EB\u30FC\u30D7\u5316\u3057\u5225\u306E\u5217\u3092\u96C6\u8A08\u3057\u3066\u3001\u7D50\u679C\u3092\u3053\u306E\u8868\u306E\u4E0B\u306B\u65B0\u3057\u3044\u8868\u3068\u3057\u3066\u66F8\u304D\u8FBC\u307F\u307E\u3059\u3002",
  "m.it_is_a_snapshot_run_it": "\u4F5C\u6210\u6642\u70B9\u306E\u30B9\u30CA\u30C3\u30D7\u30B7\u30E7\u30C3\u30C8\u3067\u3059\u3002\u6700\u65B0\u5024\u304C\u5FC5\u8981\u306A\u5834\u5408\u306F\u518D\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.group_by": "\u30B0\u30EB\u30FC\u30D7\u5316\u3059\u308B\u5217",
  "m.summarize_2": "\u96C6\u8A08\u3059\u308B\u5217",
  "m.insert_summary": "\u96C6\u8A08\u8868\u3092\u633F\u5165",
  "m.remove_duplicate_rows_2": "\u91CD\u8907\u884C\u306E\u524A\u9664",
  "m.rows_repeating_an_earlier_one_on": "\u30C1\u30A7\u30C3\u30AF\u3057\u305F\u3059\u3079\u3066\u306E\u5217\u3067\u524D\u306E\u884C\u3068\u4E00\u81F4\u3059\u308B\u884C\u3092\u524A\u9664\u3057\u307E\u3059\uFF08\u6700\u521D\u306E\u884C\u306F\u6B8B\u308A\u307E\u3059\uFF09\u3002",
  "m.matching_ignores_case_untick_a_column": "\u5927\u6587\u5B57\u30FB\u5C0F\u6587\u5B57\u306F\u533A\u5225\u3057\u307E\u305B\u3093\u3002\u884C\u756A\u53F7\u3084\u30E1\u30E2\u306A\u3069\u6BD4\u8F03\u306B\u542B\u3081\u306A\u3044\u5217\u306F\u30C1\u30A7\u30C3\u30AF\u3092\u5916\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.remove_duplicates_2": "\u91CD\u8907\u3092\u524A\u9664",
  "m.tick_at_least_one_column_to": "\u6BD4\u8F03\u3059\u308B\u5217\u30921\u3064\u4EE5\u4E0A\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.text_to_columns_2": "\u533A\u5207\u308A\u4F4D\u7F6E",
  "m.splits_the_targeted_column_on_a": "\u9078\u629E\u5217\u3092\u533A\u5207\u308A\u6587\u5B57\u3067\u5206\u5272\u3057\u3001\u53F3\u5074\u306B\u5217\u3092\u8FFD\u52A0\u3057\u307E\u3059\u3002",
  "m.the_widest_value_decides_how_many": "\u8FFD\u52A0\u3055\u308C\u308B\u5217\u6570\u306F\u6700\u3082\u5206\u5272\u6570\u306E\u591A\u3044\u5024\u3067\u6C7A\u307E\u308A\u3001\u7D50\u679C\u306F\u6587\u5B57\u5217\u3068\u3057\u3066\u5165\u529B\u3055\u308C\u307E\u3059\u3002",
  "m.separator": "\u533A\u5207\u308A\u6587\u5B57",
  "m.comma": "\u30AB\u30F3\u30DE",
  "m.semicolon": "\u30BB\u30DF\u30B3\u30ED\u30F3",
  "m.hyphen": "\u30CF\u30A4\u30D5\u30F3",
  "m.other": "\u305D\u306E\u4ED6\u2026",
  "m.split": "\u5206\u5272",
  "m.enter_a_separator_to_split_on": "\u533A\u5207\u308A\u6587\u5B57\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.find_and_replace_in_this_table": "\u3053\u306E\u8868\u3067\u691C\u7D22\u3068\u7F6E\u63DB",
  "m.only_this_table_and_only_cells": "\u5BFE\u8C61\u306F\u3053\u306E\u8868\u306E\u6587\u5B57\u5217\u30BB\u30EB\u306E\u307F\u3067\u3059\uFF08\u6570\u5F0F\u30BB\u30EB\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\uFF09\u3002",
  "m.find": "\u691C\u7D22\u3059\u308B\u6587\u5B57\u5217",
  "m.replace_with": "\u7F6E\u63DB\u5F8C\u306E\u6587\u5B57\u5217",
  "m.match_case": "\u5927\u6587\u5B57\u3068\u5C0F\u6587\u5B57\u3092\u533A\u5225",
  "m.whole_cell_only": "\u30BB\u30EB\u5185\u5BB9\u5168\u4F53\u304C\u4E00\u81F4",
  "m.replace_only_where_the_cell_is": "\u30BB\u30EB\u5168\u4F53\u304C\u691C\u7D22\u6587\u5B57\u5217\u3068\u5B8C\u5168\u306B\u4E00\u81F4\u3059\u308B\u5834\u5408\u306E\u307F\u7F6E\u63DB",
  "m.replace_all": "\u3059\u3079\u3066\u7F6E\u63DB",
  "m.enter_something_to_find": "\u691C\u7D22\u3059\u308B\u6587\u5B57\u5217\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.import_csv_excel_data_2": "CSV / Excel \u30C7\u30FC\u30BF\u306E\u30A4\u30F3\u30DD\u30FC\u30C8",
  "m.paste_rows_copied_from_excel_sheets": "Excel / Sheets \u304B\u3089\u30B3\u30D4\u30FC\u3057\u305F\u884C\uFF08\u30BF\u30D6\u533A\u5207\u308A\uFF09\u307E\u305F\u306F CSV \u3092\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u533A\u5207\u308A\u6587\u5B57\u306F\u81EA\u52D5\u5224\u5B9A\u3055\u308C\u307E\u3059\u3002\u300C\u8868\u3092\u7F6E\u304D\u63DB\u3048\u300D\u3067\u306F1\u884C\u76EE\u304C\u898B\u51FA\u3057\u306B\u306A\u308A\u307E\u3059\u3002",
  "m.replace_table": "\u8868\u3092\u7F6E\u304D\u63DB\u3048",
  "m.edit_cell_value_formula_2": "\u30BB\u30EB\u306E\u5024 / \u6570\u5F0F\u3092\u7DE8\u96C6",
  "m.formulas_start_with_and_use_excel": "\u6570\u5F0F\u306F = \u3067\u59CB\u3081\u3001Excel \u3068\u540C\u3058\u30BB\u30EB\u53C2\u7167\u3092\u4F7F\u3044\u307E\u3059\uFF08\u898B\u51FA\u3057\u304C1\u884C\u76EE\uFF09\uFF1A=SUM(B2:B4)\u3001=C2*1.08\u3001=AVERAGE(B2,B4)\u3002$ \u3092\u4ED8\u3051\u308B\u3068\uFF08=$B$2\uFF09\u30D5\u30A3\u30EB\u6642\u306B\u53C2\u7167\u304C\u56FA\u5B9A\u3055\u308C\u307E\u3059\u3002\u8A08\u7B97\u7D50\u679C\u306F\u30CE\u30FC\u30C8\u306B\u4FDD\u5B58\u3055\u308C\u3001\u81EA\u52D5\u7684\u306B\u518D\u8A08\u7B97\u3055\u308C\u307E\u3059\u3002",
  "m.apply": "\u9069\u7528",
  "m.color_scale_min_max": "\u30AB\u30E9\u30FC\u30B9\u30B1\u30FC\u30EB\uFF08\u6700\u5C0F\u2192\u6700\u5927\uFF09",
  "m.data_bar": "\u30C7\u30FC\u30BF\u30D0\u30FC",
  "m.conditional_color_rules": "\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u30EB\u30FC\u30EB",
  "m.rules_for_column_0_checked_top": "\u5217 {0} \u306E\u30EB\u30FC\u30EB\uFF08\u4E0A\u304B\u3089\u9806\u306B\u5224\u5B9A\u3057\u3001\u6700\u521D\u306B\u4E00\u81F4\u3057\u305F\u30EB\u30FC\u30EB\u3067\u7740\u8272\uFF09\u3002\u30BB\u30EB\u306B\u624B\u52D5\u3067\u8A2D\u5B9A\u3057\u305F\u8272\u304C\u5E38\u306B\u512A\u5148\u3055\u308C\u307E\u3059\u3002",
  "m.colors_every_matching_cell_in_column": "\u8868\u306E\u5217 {0} \u3067\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306B\u8272\u3092\u4ED8\u3051\u307E\u3059\u3002\u300C\u30EB\u30FC\u30EB\u3092\u8FFD\u52A0\u300D\u3067\u5024\u306E\u5909\u66F4\u306B\u8FFD\u5F93\u3057\uFF081\u5217\u306B\u8907\u6570\u8A2D\u5B9A\u53EF\uFF09\u3001\u300C1\u56DE\u3060\u3051\u9069\u7528\u300D\u3067\u305D\u306E\u5834\u3067\u7740\u8272\u3057\u307E\u3059\u3002",
  "m.edit_this_rule": "\u3053\u306E\u30EB\u30FC\u30EB\u3092\u7DE8\u96C6",
  "m.remove_this_rule_colors_it_painted": "\u3053\u306E\u30EB\u30FC\u30EB\u3092\u524A\u9664\uFF08\u5857\u3089\u308C\u305F\u8272\u306F\u6B8B\u308A\u307E\u3059\uFF09",
  "m.remove_this_rule": "\u3053\u306E\u30EB\u30FC\u30EB\u3092\u524A\u9664",
  "m.edit_rule_0": "\u30EB\u30FC\u30EB {0} \u3092\u7DE8\u96C6",
  "m.new_rule": "\u65B0\u3057\u3044\u30EB\u30FC\u30EB",
  "m.condition": "\u6761\u4EF6",
  "m.matches_pattern": "\u30D1\u30BF\u30FC\u30F3\u306B\u4E00\u81F4",
  "m.min_max_e_g_10_20": "\u6700\u5C0F ~ \u6700\u5927\uFF08\u4F8B\uFF1A10 ~ 20\uFF09",
  "m.pattern_e_g_f_150": "\u30D1\u30BF\u30FC\u30F3\uFF08\u4F8B\uFF1A^F-?150\uFF09",
  "m.value_e_g_0": "\u5024\uFF08\u4F8B\uFF1A0\uFF09",
  "m.a_bar_behind_every_numeric_cell": "\u3053\u306E\u5217\u306E\u6570\u5024\u30BB\u30EB\u306E\u80CC\u666F\u306B\u3001\u5217\u306E\u6700\u5927\u5024\u306B\u5BFE\u3059\u308B\u5272\u5408\u3067\u30D0\u30FC\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.it_is_drawn_on_screen_and": "\u753B\u9762\u4E0A\u306B\u63CF\u753B\u3059\u308B\u3060\u3051\u3067\u30CE\u30FC\u30C8\u306B\u306F\u66F8\u304D\u8FBC\u307E\u306A\u3044\u305F\u3081\u3001\u5024\u306E\u5909\u66F4\u3084\u30D5\u30A3\u30EB\u30BF\u30FC\u306B\u8FFD\u5F93\u3057\u3066\u518D\u8A08\u7B97\u3055\u308C\u307E\u3059\u3002",
  "m.a_mark_before_every_numeric_cell": "\u3053\u306E\u5217\u306E\u6570\u5024\u30BB\u30EB\u306E\u524D\u306B\u3001\u5217\u306E\u5024\u306E\u7BC4\u56F2\u30923\u7B49\u5206\u3057\u305F\u3069\u306E\u533A\u5206\u306B\u5C5E\u3059\u308B\u304B\u3092\u793A\u3059\u30A2\u30A4\u30B3\u30F3\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.drawn_on_screen_and_never_written": "\u753B\u9762\u4E0A\u306B\u63CF\u753B\u3059\u308B\u3060\u3051\u3067\u30CE\u30FC\u30C8\u306B\u306F\u66F8\u304D\u8FBC\u307E\u306A\u3044\u305F\u3081\u3001\u5024\u306E\u5909\u66F4\u3084\u30D5\u30A3\u30EB\u30BF\u30FC\u306B\u8FFD\u5F93\u3057\u307E\u3059\u3002",
  "m.icons": "\u30A2\u30A4\u30B3\u30F3",
  "m.traffic_lights": "\u25CF  \u4FE1\u53F7",
  "m.update_rule": "\u30EB\u30FC\u30EB\u3092\u66F4\u65B0",
  "m.add_rule": "\u30EB\u30FC\u30EB\u3092\u8FFD\u52A0",
  "m.low_fill_column_minimum": "\u6700\u5C0F\u5024\u306E\u8272\uFF08\u5217\u306E\u6700\u5C0F\u5024\uFF09",
  "m.bar_color": "\u30D0\u30FC\u306E\u8272",
  "m.cell_fill": "\u5857\u308A\u3064\u3076\u3057",
  "m.no_fill_this_rule_leaves_cell": "\u5857\u308A\u3064\u3076\u3057\u306A\u3057\uFF1A\u3053\u306E\u30EB\u30FC\u30EB\u306F\u5857\u308A\u3064\u3076\u3057\u3092\u5909\u66F4\u3057\u307E\u305B\u3093",
  "m.high_fill_column_maximum": "\u6700\u5927\u5024\u306E\u8272\uFF08\u5217\u306E\u6700\u5927\u5024\uFF09",
  "m.text_color": "\u6587\u5B57\u8272",
  "m.no_text_color_this_rule_leaves": "\u6587\u5B57\u8272\u306A\u3057\uFF1A\u3053\u306E\u30EB\u30FC\u30EB\u306F\u6587\u5B57\u8272\u3092\u5909\u66F4\u3057\u307E\u305B\u3093",
  "m.apply_once": "1\u56DE\u3060\u3051\u9069\u7528",
  "m.pick_a_low_and_a_high": "\u30AB\u30E9\u30FC\u30B9\u30B1\u30FC\u30EB\u306E\u6700\u5C0F\u8272\u3068\u6700\u5927\u8272\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
  "m.pick_a_color_for_the_bar": "\u30D0\u30FC\u306E\u8272\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
  "m.between_needs_two_values_like_10": "\u7BC4\u56F2\u6307\u5B9A\u306B\u306F 10 ~ 20 \u306E\u3088\u3046\u306B2\u3064\u306E\u5024\u304C\u5FC5\u8981\u3067\u3059\u3002",
  "m.enter_a_pattern_note_and_can": '\u30D1\u30BF\u30FC\u30F3\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08: ; " | \u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093\uFF09\u3002',
  "m.that_pattern_isn_t_a_valid": "\u6B63\u898F\u8868\u73FE\u3068\u3057\u3066\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\u3002",
  "m.format_cells_2": "\u30BB\u30EB\u306E\u66F8\u5F0F\u8A2D\u5B9A",
  "m.rewrites_matching_cells_in_the_chosen": "\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u3092\u9078\u629E\u3057\u305F\u5F62\u5F0F\u30671\u56DE\u66F8\u304D\u63DB\u3048\u307E\u3059\u3002Markdown \u304C\u6B63\u3067\u3042\u308B\u305F\u3081\u3001\u96A0\u308C\u305F\u60C5\u5831\u306F\u6B8B\u308A\u307E\u305B\u3093\u3002",
  "m.percent": "\u30D1\u30FC\u30BB\u30F3\u30C8",
  "m.date": "\u65E5\u4ED8",
  "m.apply_to_0": "{0}\u306B\u9069\u7528",
  "m.keep_formatting_this_0_new_and": "\u3053\u306E{0}\u306E\u66F8\u5F0F\u3092\u4FDD\u6301\uFF08\u65B0\u898F\u30FB\u7DE8\u96C6\u3057\u305F\u30BB\u30EB\u306B\u3082\u81EA\u52D5\u9069\u7528\uFF09",
  "m.symbol": "\u8A18\u53F7",
  "m.decimal_places": "\u5C0F\u6570\u70B9\u4EE5\u4E0B\u306E\u6841\u6570",
  "m.thousands_separator": "\u6841\u533A\u5207\u308A\uFF08,\uFF09\u3092\u4F7F\u7528\u3059\u308B",
  "m.negative_numbers": "\u8CA0\u306E\u6570\u306E\u8868\u793A\u5F62\u5F0F",
  "m.search_settings": "\u8A2D\u5B9A\u3092\u691C\u7D22...",
  "m.buy_me_a_coffee": "Buy me a coffee",
  "m.show_notifications": "\u901A\u77E5\u3092\u8868\u793A",
  "m.show_popup_notices_from_power_tables": "Power Tables Enhanced \u306E\u30DD\u30C3\u30D7\u30A2\u30C3\u30D7\u901A\u77E5\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u30B9\u30DE\u30FC\u30C8\u30D5\u30A9\u30F3\u306A\u3069\u3067\u753B\u9762\u3092\u3059\u3063\u304D\u308A\u3055\u305B\u305F\u3044\u5834\u5408\u306F\u30AA\u30D5\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.when_off_power_tables_suppresses_every": "\u30AA\u30D5\u306B\u3059\u308B\u3068\u3001\u9032\u6357\u30FB\u6210\u529F\u30FB\u8B66\u544A\u30FB\u30A8\u30E9\u30FC\u3092\u542B\u3080\u3059\u3079\u3066\u306E\u30DD\u30C3\u30D7\u30A2\u30C3\u30D7\u901A\u77E5\u3092\u8868\u793A\u3057\u307E\u305B\u3093\u3002",
  "m.panel_style": "\u30D1\u30CD\u30EB\u306E\u8868\u793A\u65B9\u6CD5",
  "m.where_the_power_tables_panel_lives": "Power Tables Enhanced \u30D1\u30CD\u30EB\u306E\u8868\u793A\u5834\u6240\u3002\u3069\u3061\u3089\u304B\u4E00\u65B9\u306E\u307F\u8868\u793A\u3055\u308C\u3001\u5207\u308A\u66FF\u3048\u308B\u3068\u3082\u3046\u4E00\u65B9\u306F\u9589\u3058\u307E\u3059\u3002",
  "m.the_panel_is_the_control_surface": "\u30D1\u30CD\u30EB\u306F\u8272\u898B\u672C\u30FB\u8868\u793A\u5F62\u5F0F\u30FB\u30C7\u30FC\u30BF\u30C4\u30FC\u30EB\u3092\u5099\u3048\u305F\u64CD\u4F5C\u753B\u9762\u3067\u3059\u3002\u300C\u30B5\u30A4\u30C9\u30D0\u30FC\u300D\u306F\u30D0\u30C3\u30AF\u30EA\u30F3\u30AF\u306E\u3088\u3046\u306B\u53F3\u5074\u306B\u56FA\u5B9A\u3001\u300C\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\u300D\u306F\u8868\u306E\u6A2A\u306B\u7F6E\u3051\u308B\u5C0F\u3055\u306A\u79FB\u52D5\u53EF\u80FD\u30A6\u30A3\u30F3\u30C9\u30A6\u3067\u3059\u3002",
  "m.sidebar_pane": "\u30B5\u30A4\u30C9\u30D0\u30FC",
  "m.floating_panel": "\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\u30D1\u30CD\u30EB",
  "m.table_toolbar": "\u8868\u30C4\u30FC\u30EB\u30D0\u30FC",
  "m.dock_a_formatting_row_and_a": "\u30AB\u30FC\u30BD\u30EB\u304C\u8868\u5185\u306B\u3042\u308B\u3068\u304D\u3001\u66F8\u5F0F\u30C4\u30FC\u30EB\u30D0\u30FC\u3068\u6570\u5F0F\u30D0\u30FC\u3092\u8868\u306E\u4E0A\u306B\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.puts_the_per_cell_tools_where": "\u914D\u7F6E\u30FB\u6587\u5B57\u30B9\u30BF\u30A4\u30EB\u30FB\u8272\u30FB\u8868\u793A\u5F62\u5F0F\u30FB\u7F6B\u7DDA\u30921\u884C\u76EE\u306B\u3001\u6570\u5F0F\u30D0\u30FC\u30922\u884C\u76EE\u306B\u3001\u30A8\u30C7\u30A3\u30BF\u30FC\u306E\u30C4\u30FC\u30EB\u30D0\u30FC\u306E\u4E0B\u306B\u8868\u793A\u3057\u307E\u3059\uFF08\u8868\u306E\u4E2D\u306B\u3044\u308B\u9593\u306E\u307F\uFF09\u3002\u30AA\u30F3\u306B\u3059\u308B\u3068\u3001\u30B5\u30A4\u30C9\u30D1\u30CD\u30EB\u304B\u3089\u306F\u3053\u308C\u3089\u306E\u9805\u76EE\u304C\u7701\u304B\u308C\u3001\u8868\u5358\u4F4D\u306E\u9805\u76EE\uFF08\u30C7\u30FC\u30BF\u3001\u3053\u306E\u8868\uFF09\u3060\u3051\u304C\u6B8B\u308A\u307E\u3059\u3002\u30B9\u30DE\u30FC\u30C8\u30D5\u30A9\u30F3\u3067\u306F\u5E38\u306B\u30D1\u30CD\u30EB\u306B\u3059\u3079\u3066\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.auto_open_panel": "\u30D1\u30CD\u30EB\u3092\u81EA\u52D5\u3067\u958B\u304F",
  "m.reveal_the_panel_whenever_you_start": "\u8868\u306E\u4E2D\u3067\u4F5C\u696D\u3092\u59CB\u3081\u305F\u3068\u304D\u306B\u30D1\u30CD\u30EB\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.putting_the_cursor_in_a_table": "\u8868\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u304F\u304B\u30BB\u30EB\u3092\u9078\u629E\u3059\u308B\u3068\u3001\u4E0A\u3067\u9078\u3093\u3060\u30D1\u30CD\u30EB\uFF08\u30B5\u30A4\u30C9\u30D0\u30FC\u307E\u305F\u306F\u30D5\u30ED\u30FC\u30C6\u30A3\u30F3\u30B0\uFF09\u3092\u958B\u304D\u307E\u3059\u3002\u9589\u3058\u305F\u5834\u5408\u306F\u305D\u306E\u8868\u3067\u4F5C\u696D\u3057\u3066\u3044\u308B\u9593\u306F\u9589\u3058\u305F\u307E\u307E\u306B\u306A\u308A\u3001\u5225\u306E\u8868\u306B\u79FB\u308B\u3068\u3082\u3046\u4E00\u5EA6\u8868\u793A\u3057\u307E\u3059\u3002\u30AA\u30D5\u306E\u5834\u5408\u306F\u30EA\u30DC\u30F3\u306E\u8868\u30A2\u30A4\u30B3\u30F3\u307E\u305F\u306F\u300C\u30D1\u30CD\u30EB\u3092\u958B\u304F\u300D\u30B3\u30DE\u30F3\u30C9\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.open_panel_on_startup": "\u8D77\u52D5\u6642\u306B\u30D1\u30CD\u30EB\u3092\u958B\u304F",
  "m.opens_the_panel_as_soon_as": "Obsidian \u306E\u8D77\u52D5\u76F4\u5F8C\u306B\u30D1\u30CD\u30EB\u3092\u958B\u304D\u307E\u3059\u3002",
  "m.cell_reference_guides": "\u884C\u756A\u53F7\u30FB\u5217\u8A18\u53F7\u3092\u8868\u793A",
  "m.show_excel_style_column_letters_above": "\u3059\u3079\u3066\u306E\u8868\u306E\u4E0A\u306B Excel \u98A8\u306E\u5217\u8A18\u53F7\u3001\u6A2A\u306B\u884C\u756A\u53F7\u3092\u8868\u793A\u3057\u3001\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.paints_column_letters_a_b_c": "\u5404\u8868\u306E\u4E0A\u306B\u5217\u8A18\u53F7\uFF08A, B, C\uFF09\u3001\u6A2A\u306B\u884C\u756A\u53F7\u3092\u8868\u793A\u3057\u3001=SUM(B2:B4) \u306E\u3088\u3046\u306A\u30BB\u30EB\u53C2\u7167\u3092\u8AAD\u307F\u66F8\u304D\u3057\u3084\u3059\u304F\u3057\u307E\u3059\u3002\u898B\u51FA\u3057\u304C1\u884C\u76EE\u3001\u6700\u521D\u306E\u30C7\u30FC\u30BF\u884C\u304C2\u884C\u76EE\u3067\u3001Excel \u3068\u540C\u3058\u3067\u3059\u3002\u8A18\u53F7\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u5217\u3001\u756A\u53F7\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u884C\u3001\u5DE6\u4E0A\u306E\u89D2\u3067\u8868\u5168\u4F53\u3092\u9078\u629E\u3067\u304D\u3001\u30C9\u30E9\u30C3\u30B0\u3084 Shift+\u30AF\u30EA\u30C3\u30AF\u3067\u7BC4\u56F2\u3092\u9078\u629E\u3067\u304D\u307E\u3059\u3002\u30CE\u30FC\u30C8\u306B\u306F\u4F55\u3082\u4FDD\u5B58\u3055\u308C\u307E\u305B\u3093\u3002",
  "m.subtly_tint_alternating_table_rows_the": "\u8868\u306E1\u884C\u304A\u304D\u306B\u8584\u3044\u8272\u3092\u4ED8\u3051\u307E\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.tints_every_other_row_so_wide": "1\u884C\u304A\u304D\u306B\u8272\u3092\u4ED8\u3051\u3066\u3001\u6A2A\u306B\u5E83\u3044\u8868\u3092\u8AAD\u307F\u3084\u3059\u304F\u3057\u307E\u3059\u3002\u8868\u793A\u4E0A\u306E\u307F\u3067\u3001\u30CE\u30FC\u30C8\u306F\u5909\u66F4\u3055\u308C\u307E\u305B\u3093\u3002",
  "m.fill_handle": "\u30D5\u30A3\u30EB\u30CF\u30F3\u30C9\u30EB",
  "m.put_excel_s_small_square_on": "\u9078\u629E\u7BC4\u56F2\u306E\u53F3\u4E0B\u306B Excel \u3068\u540C\u3058\u5C0F\u3055\u306A\u56DB\u89D2\u3092\u8868\u793A\u3057\u3001\u30C9\u30E9\u30C3\u30B0\u3067\u9023\u7D9A\u30C7\u30FC\u30BF\u3084\u30B3\u30D4\u30FC\u3092\u5165\u529B\u3067\u304D\u308B\u3088\u3046\u306B\u3057\u307E\u3059\u3002",
  "m.drag_the_square_on_the_bottom": "\u9078\u629E\u7BC4\u56F2\u306E\u53F3\u4E0B\u306E\u56DB\u89D2\u3092\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068\u3001\u30C9\u30E9\u30C3\u30B0\u3057\u305F\u30BB\u30EB\u306B\u30C7\u30FC\u30BF\u3092\u5165\u529B\u3057\u3001\u5165\u529B\u3055\u308C\u308B\u5024\u304C\u30DD\u30A4\u30F3\u30BF\u30FC\u306E\u6A2A\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002\u65E5\u4ED8\u306F1\u65E5\u305A\u3064\uFF08\u9078\u629E\u7BC4\u56F2\u304C\u6708\u5358\u4F4D\u306A\u30891\u304B\u6708\u305A\u3064\uFF09\u30012\u3064\u4EE5\u4E0A\u306E\u6570\u5024\u306F\u305D\u306E\u5DEE\u5206\u3067\u30011\u3064\u306E\u6570\u5024\u306F\u30B3\u30D4\u30FC\u3001\u66DC\u65E5\u3084\u6708\u540D\u306F\u9806\u306B\u3001\u6570\u5B57\u3092\u542B\u3080\u6587\u5B57\u5217\u306F\u6570\u5B57\u3092\u5897\u5206\u3057\u3066\u5165\u529B\u3057\u307E\u3059\u3002\u6570\u5F0F\u306F\u5916\u633F\u305B\u305A\u3001\u53C2\u7167\u3092\u305A\u3089\u3057\u3066\u30B3\u30D4\u30FC\u3057\u307E\u3059\uFF08=C2-B2 \u3092\u4E0B\u3078\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068 =C3-B3\uFF09\u3002\u9023\u7D9A\u6027\u306E\u306A\u3044\u3082\u306E\u306F\u7E70\u308A\u8FD4\u3057\u307E\u3059\u3002\u30C9\u30E9\u30C3\u30B0\u5168\u4F53\u30671\u56DE\u306E\u64CD\u4F5C\u3068\u3057\u3066\u6271\u308F\u308C\u30011\u56DE\u3067\u5143\u306B\u623B\u305B\u307E\u3059\u3002",
  "m.compact_tables": "\u8868\u306E\u884C\u9593\u3092\u8A70\u3081\u308B",
  "m.reduce_table_cell_padding_the_panel": "\u8868\u306E\u30BB\u30EB\u5185\u4F59\u767D\u3092\u5C0F\u3055\u304F\u3057\u307E\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.cuts_cell_padding_so_dense_tables": "\u30BB\u30EB\u5185\u4F59\u767D\u3092\u5C0F\u3055\u304F\u3057\u3066\u3001\u884C\u6570\u306E\u591A\u3044\u8868\u3092\u3088\u308A\u591A\u304F\u753B\u9762\u306B\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.fill_every_table_s_header_row": "\u3059\u3079\u3066\u306E\u8868\u306E\u898B\u51FA\u3057\u884C\u3092\u8272\u3067\u5857\u308A\u3064\u3076\u3057\u307E\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.paints_every_table_s_header_row": "\u3059\u3079\u3066\u306E\u8868\u306E\u898B\u51FA\u3057\u884C\u3092\u5857\u308A\u3064\u3076\u3057\u3066\u3001\u30C7\u30FC\u30BF\u3068\u533A\u5225\u3057\u3084\u3059\u304F\u3057\u307E\u3059\u3002\u30AB\u30E9\u30FC\u30D4\u30C3\u30AB\u30FC\u3067\u8272\u3092\u3001\u30C8\u30B0\u30EB\u3067\u6A5F\u80FD\u306E\u30AA\u30F3/\u30AA\u30D5\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002",
  "m.header_fill_in_dark_mode": "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u306E\u898B\u51FA\u3057\u884C\u306E\u8272",
  "m.color_used_for_the_header_fill": "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u6642\u306E\u898B\u51FA\u3057\u884C\u306E\u5857\u308A\u3064\u3076\u3057\u8272\u3002\u5909\u66F4\u3059\u308B\u307E\u3067\u306F\u4E0A\u3068\u540C\u3058\u8272\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
  "m.a_separate_header_color_used_only": "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u6642\u306B\u306E\u307F\u4F7F\u7528\u3059\u308B\u898B\u51FA\u3057\u8272\u3067\u3059\u3002\u660E\u308B\u3044\u8272\u304C\u307E\u3076\u3057\u304F\u306A\u3089\u306A\u3044\u3088\u3046\u306B\u8A2D\u5B9A\u3067\u304D\u307E\u3059\u3002\u672A\u8A2D\u5B9A\u306E\u5834\u5408\u306F\u901A\u5E38\u306E\u898B\u51FA\u3057\u8272\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
  "m.sticky_headers": "\u898B\u51FA\u3057\u884C\u3092\u56FA\u5B9A",
  "m.keep_the_header_row_pinned_while": "\u9577\u3044\u8868\u3092\u30B9\u30AF\u30ED\u30FC\u30EB\u3057\u3066\u3082\u898B\u51FA\u3057\u884C\u3092\u56FA\u5B9A\u3057\u307E\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.pins_the_header_row_to_the": "\u8868\u8A08\u7B97\u30BD\u30D5\u30C8\u306E\u30A6\u30A3\u30F3\u30C9\u30A6\u67A0\u306E\u56FA\u5B9A\u306E\u3088\u3046\u306B\u3001\u9577\u3044\u8868\u3092\u30B9\u30AF\u30ED\u30FC\u30EB\u3057\u3066\u3082\u898B\u51FA\u3057\u884C\u3092\u30DA\u30A4\u30F3\u306E\u4E0A\u7AEF\u306B\u56FA\u5B9A\u3057\u307E\u3059\u3002",
  "m.a_filter_button_on_every_column": "\u95B2\u89A7\u30E2\u30FC\u30C9\u3068\u30E9\u30A4\u30D6\u30D7\u30EC\u30D3\u30E5\u30FC\u306E\u4E21\u65B9\u3067\u3001\u5404\u5217\u306E\u898B\u51FA\u3057\u306B\u30D5\u30A3\u30EB\u30BF\u30FC\u30DC\u30BF\u30F3\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u30D5\u30A3\u30EB\u30BF\u30FC\u306F\u753B\u9762\u4E0A\u3067\u884C\u3092\u975E\u8868\u793A\u306B\u3059\u308B\u3060\u3051\u3067\u3001\u30CE\u30FC\u30C8\u306B\u66F8\u304D\u8FBC\u307E\u308C\u308B\u306E\u306F\u898B\u51FA\u3057\u30BB\u30EB\u306E\u30D5\u30A3\u30EB\u30BF\u30FC\u6761\u4EF6\u306E\u307F\u3067\u3059\u3002\u30D1\u30CD\u30EB\u306E\u300C\u3053\u306E\u8868\u300D\u30DC\u30BF\u30F3\u3067\u8868\u3054\u3068\u306B\u4E0A\u66F8\u304D\u3067\u304D\u307E\u3059\u3002",
  "m.puts_excel_s_filter_button_on": "\u5404\u5217\u306E\u898B\u51FA\u3057\u306B Excel \u3068\u540C\u3058\u30D5\u30A3\u30EB\u30BF\u30FC\u30DC\u30BF\u30F3\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u30C9\u30ED\u30C3\u30D7\u30C0\u30A6\u30F3\u304B\u3089\u4E26\u3079\u66FF\u3048\u3001\u6B8B\u3059\u5024\u306E\u30C1\u30A7\u30C3\u30AF\u3001\u6761\u4EF6\uFF08\u542B\u3080\u3001\u3067\u59CB\u307E\u308B\u3001\u3088\u308A\u5927\u304D\u3044\u3001\u7BC4\u56F2\u3001\u7A7A\u767D\uFF09\u3092\u6307\u5B9A\u3067\u304D\u307E\u3059\u3002\u3044\u305A\u308C\u304B\u306E\u5217\u306E\u6761\u4EF6\u306B\u5408\u308F\u306A\u3044\u884C\u306F\u753B\u9762\u4E0A\u3067\u975E\u8868\u793A\u306B\u306A\u308A\u3001\u884C\u304C\u66F8\u304D\u63DB\u3048\u3089\u308C\u308B\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u6761\u4EF6\u306F\u898B\u51FA\u3057\u30BB\u30EB\u306B\u4FDD\u5B58\u3055\u308C\u308B\u305F\u3081\u3001\u30CE\u30FC\u30C8\u3092\u958B\u304D\u76F4\u3057\u3066\u3082\u3001\u4E26\u3079\u66FF\u3048\u3084\u5217\u306E\u79FB\u52D5\u5F8C\u3082\u7DAD\u6301\u3055\u308C\u307E\u3059\u3002",
  "m.hide_cell_markup_while_editing": "\u7DE8\u96C6\u4E2D\u306B\u30BB\u30EB\u306E\u30DE\u30FC\u30AF\u30A2\u30C3\u30D7\u3092\u96A0\u3059",
  "m.in_live_preview_collapse_the_span": "\u30E9\u30A4\u30D6\u30D7\u30EC\u30D3\u30E5\u30FC\u3067\u30BB\u30EB\u3092\u7DE8\u96C6\u3059\u308B\u3068\u304D\u3001<span> \u30E9\u30C3\u30D1\u30FC\u3068\u5024\u5168\u4F53\u306E **\u592A\u5B57** / *\u659C\u4F53* / ~~\u53D6\u308A\u6D88\u3057\u7DDA~~ \u3092\u6298\u308A\u305F\u305F\u307F\u3001\u8272\u4ED8\u304D\u306E\u307E\u307E\u8868\u793A\u3057\u307E\u3059\u3002\u30BD\u30FC\u30B9\u30E2\u30FC\u30C9\u3067\u306F\u5E38\u306B\u5143\u306E\u30DE\u30FC\u30AF\u30A2\u30C3\u30D7\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "m.colors_and_formats_live_in_a": "\u8272\u3084\u66F8\u5F0F\u306F\u5404\u30BB\u30EB\u306E Markdown \u5185\u306E\u5C0F\u3055\u306A <span> \u30E9\u30C3\u30D1\u30FC\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u30AA\u30F3\u306B\u3059\u308B\u3068\u3001\u30E9\u30A4\u30D6\u30D7\u30EC\u30D3\u30E5\u30FC\u306E\u7DE8\u96C6\u4E2D\u306F\u30E9\u30C3\u30D1\u30FC\u3092\u96A0\u3057\u3001HTML \u3067\u306F\u306A\u304F\u63CF\u753B\u3055\u308C\u305F\u30BB\u30EB\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u4FDD\u5B58\u5185\u5BB9\u3092\u305D\u306E\u307E\u307E\u898B\u305F\u3044\u5834\u5408\u306F\u30AA\u30D5\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "m.palette": "\u30AB\u30E9\u30FC\u30D1\u30EC\u30C3\u30C8",
  "m.the_colors_offered_by_the_panel": "\u30D1\u30CD\u30EB\u306E\u8272\u898B\u672C\u306B\u8868\u793A\u3059\u308B\u8272\u3002\u30AB\u30F3\u30DE\u533A\u5207\u308A\u306E16\u9032\u30AB\u30E9\u30FC\u3067\u30011\u884C8\u8272\u3001\u6700\u592732\u8272\u3002\u5909\u66F4\u306F\u30D1\u30CD\u30EB\u3092\u958B\u304D\u76F4\u3059\u3068\u53CD\u6620\u3055\u308C\u307E\u3059\u3002",
  "m.these_are_the_swatches_you_click": "\u30D1\u30CD\u30EB\u306E\u300C\u8272\u300D\u30BB\u30AF\u30B7\u30E7\u30F3\u306B\u8868\u793A\u3055\u308C\u308B\u8272\u898B\u672C\u3067\u3059\u3002\u5857\u308A\u3064\u3076\u3057\u30FB\u6587\u5B57\u8272\u30FB\u30CF\u30A4\u30E9\u30A4\u30C8\u306F\u3059\u3079\u3066\u3053\u306E\u8272\u898B\u672C\u304B\u3089\u9078\u3073\u307E\u3059\u3002#FFEE00, #0B6BCB \u306E\u3088\u3046\u306B\u30AB\u30F3\u30DE\u533A\u5207\u308A\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u30028\u8272\u3054\u3068\u306B\u65B0\u3057\u3044\u884C\u306B\u306A\u308A\u307E\u3059\u3002",
  "m.palette_dark_mode": "\u30AB\u30E9\u30FC\u30D1\u30EC\u30C3\u30C8\uFF08\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\uFF09",
  "m.optional_swatches_shown_while_the_app": "\u4EFB\u610F\uFF1A\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u6642\u306B\u8868\u793A\u3059\u308B\u8272\u898B\u672C\uFF08\u5F62\u5F0F\u306F\u4E0A\u3068\u540C\u3058\uFF09\u3002\u7A7A\u6B04\u306E\u5834\u5408\u306F\u5171\u901A\u306E\u30D1\u30EC\u30C3\u30C8\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
  "m.an_optional_second_palette_shown_while": "\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u6642\u306B\u8868\u793A\u3059\u308B2\u3064\u76EE\u306E\u30D1\u30EC\u30C3\u30C8\u3067\u3059\u3002\u6697\u3044\u80CC\u666F\u3067\u8272\u3042\u305B\u3066\u898B\u3048\u308B\u8272\u3092\u5DEE\u3057\u66FF\u3048\u3089\u308C\u307E\u3059\u3002\u7A7A\u6B04\u306E\u5834\u5408\u306F\u30E1\u30A4\u30F3\u306E\u30D1\u30EC\u30C3\u30C8\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
  "m.panel": "\u30D1\u30CD\u30EB",
  "m.appearance": "\u5916\u89B3",
  "m.ascending": "\u6607\u9806",
  "m.descending": "\u964D\u9806",
  "m.scope_cell": "\u30BB\u30EB",
  "m.scope_row": "\u884C",
  "m.scope_column": "\u5217",
  "m.scope_table": "\u8868",
  "m.fn_sum": "\u5408\u8A08",
  "m.fn_average": "\u5E73\u5747",
  "m.fn_min": "\u6700\u5C0F\u5024",
  "m.fn_max": "\u6700\u5927\u5024",
  "m.fn_count": "\u500B\u6570",
  "m.flt_showing": "\u8868\u793A\uFF1A",
  "m.flt_hiding": "\u975E\u8868\u793A\uFF1A",
  "m.flt_equals": "\u3068\u7B49\u3057\u3044",
  "m.flt_contains": "\u3092\u542B\u3080",
  "m.flt_between": "\u306E\u7BC4\u56F2",
  "m.between_10_20": "\u7BC4\u56F2\uFF0810 ~ 20\uFF09",
  "m.rule_matches": "\u30D1\u30BF\u30FC\u30F3\u4E00\u81F4",
  "m.rule_icon_set": "\u30A2\u30A4\u30B3\u30F3\u30BB\u30C3\u30C8",
  "m.delete": "\u524A\u9664",
  "m.url_placeholder": "https://example.com \u307E\u305F\u306F\u30CE\u30FC\u30C8\u540D",
  "m.fill_list_from_column": "\u3053\u306E\u5217\u306B\u65E2\u306B\u3042\u308B\u5024\u304B\u3089\u30EA\u30B9\u30C8\u3092\u4F5C\u6210",
  "m.space": "\u30B9\u30DA\u30FC\u30B9",
  "m.tab": "\u30BF\u30D6",
  "m.rule_ge": "\u4EE5\u4E0A",
  "m.rule_le": "\u4EE5\u4E0B",
  "m.rule_ne": "\u3068\u7B49\u3057\u304F\u306A\u3044",
  "m.rule_outside": "\u7BC4\u56F2\u5916\uFF08\u898F\u683C\u5916\uFF09",
  "m.rule_dup": "\u91CD\u8907\u3059\u308B\u5024",
  "m.rule_uniq": "\u4E00\u610F\u306E\u5024",
  "m.rule_max": "\u5217\u306E\u6700\u5927\u5024",
  "m.rule_min": "\u5217\u306E\u6700\u5C0F\u5024",
  "m.rule_formula": "\u6570\u5F0F\u304C\u771F",
  "m.rule_formula_placeholder": "2\u884C\u76EE\u7528\u306E\u6570\u5F0F\uFF08\u4F8B\uFF1A=B2>C2\uFF09",
  "m.rule_formula_needs_eq": "\u6570\u5F0F\u30EB\u30FC\u30EB\u306F = \u3067\u59CB\u3081\u3001\u6700\u521D\u306E\u30C7\u30FC\u30BF\u884C\uFF082\u884C\u76EE\uFF09\u3092\u57FA\u6E96\u306B\u8A18\u8FF0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.required": "\u5FC5\u9808\u5165\u529B\u3067\u3059\u3002",
  "v.not_number": "\u6570\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.not_integer": "\u6574\u6570\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.between": "{0} \u4EE5\u4E0A {1} \u4EE5\u4E0B\u306E\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.min": "{0} \u4EE5\u4E0A\u306E\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.max": "{0} \u4EE5\u4E0B\u306E\u5024\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.not_date": "\u65E5\u4ED8\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\uFF08\u4F8B\uFF1A2026-04-01\uFF09\u3002",
  "v.date_min": "{0} \u4EE5\u964D\u306E\u65E5\u4ED8\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.date_max": "{0} \u4EE5\u524D\u306E\u65E5\u4ED8\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.not_in_list": "\u6B21\u306E\u3044\u305A\u308C\u304B\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\uFF1A{0}",
  "v.not_checkbox": "\u3053\u306E\u5217\u306F\u30C1\u30A7\u30C3\u30AF\u30DC\u30C3\u30AF\u30B9\uFF08[ ] \u307E\u305F\u306F [x]\uFF09\u3067\u3059\u3002",
  "v.min_len": "{0} \u6587\u5B57\u4EE5\u4E0A\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.max_len": "{0} \u6587\u5B57\u4EE5\u5185\u3067\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "v.custom": "\u3053\u306E\u5217\u306E\u5165\u529B\u6761\u4EF6\u3092\u6E80\u305F\u3057\u3066\u3044\u307E\u305B\u3093\u3002",
  "c.auto": "\u81EA\u52D5",
  "c.bins": "\u30D2\u30B9\u30C8\u30B0\u30E9\u30E0\u306E\u533A\u9593\u6570",
  "c.col_help": "\u5217\u8A18\u53F7\uFF08A\uFF09\u307E\u305F\u306F\u898B\u51FA\u3057\u540D\u3002\u7A7A\u6B04\u306A\u3089\u884C\u756A\u53F7",
  "c.colors": "\u7CFB\u5217\u306E\u8272",
  "c.copied": "SVG \u3092\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u306B\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002",
  "c.copy_svg": "SVG \u3068\u3057\u3066\u30B3\u30D4\u30FC",
  "c.dialog_title": "\u30B0\u30E9\u30D5",
  "c.edit": "\u30B0\u30E9\u30D5\u3092\u7DE8\u96C6",
  "c.err_no_table": "\u30B0\u30E9\u30D5\u306E\u53C2\u7167\u5148\u306E\u8868\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002\u300C\u8868\u306E\u540D\u524D\u300D\u30B3\u30DE\u30F3\u30C9\u3067\u8868\u306B\u540D\u524D\u3092\u4ED8\u3051\u3001\u30B0\u30E9\u30D5\u306E\u53C2\u7167\u5148\u306B\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "c.err_note": "\u30CE\u30FC\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093: {0}",
  "c.err_table": "\u300C{0}\u300D\u3068\u3044\u3046\u540D\u524D\u306E\u8868\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
  "c.height": "\u9AD8\u3055\uFF08px\uFF09",
  "c.legend": "\u51E1\u4F8B",
  "c.legend_top": "\u4E0A",
  "c.legend_bottom": "\u4E0B",
  "c.legend_right": "\u53F3",
  "c.legend_none": "\u8868\u793A\u3057\u306A\u3044",
  "c.line_style": "\u7DDA\u306E\u7A2E\u985E",
  "c.line_solid": "\u5B9F\u7DDA",
  "c.line_dashed": "\u7834\u7DDA",
  "c.line_dotted": "\u70B9\u7DDA",
  "c.lines": "\u6298\u308C\u7DDA\u3067\u63CF\u304F\u7CFB\u5217\uFF08\u8907\u5408\u30B0\u30E9\u30D5\uFF09",
  "c.lines_help": "\u8907\u5408\u30B0\u30E9\u30D5\u3067\u6298\u308C\u7DDA\u306B\u3059\u308B\u7CFB\u5217\u3002\u305D\u308C\u4EE5\u5916\u306F\u68D2\u306B\u306A\u308A\u307E\u3059\u3002",
  "c.log_x": "X \u8EF8\u3092\u5BFE\u6570\u76EE\u76DB\u306B\u3059\u308B",
  "c.log_y": "Y \u8EF8\u3092\u5BFE\u6570\u76EE\u76DB\u306B\u3059\u308B",
  "c.markers": "\u30DE\u30FC\u30AB\u30FC\u3092\u8868\u793A",
  "c.ref_help": "\u300C\u540D\u524D=\u5024\u300D\u3092\u30AB\u30F3\u30DE\u533A\u5207\u308A\u3067\u3002:#\u8272 \u3067\u8272\u6307\u5B9A\u3001x: \u3092\u4ED8\u3051\u308B\u3068\u7E26\u7DDA",
  "c.ref_lines": "\u57FA\u6E96\u7DDA",
  "c.ref_placeholder": "\u4E0A\u9650=100, \u4E0B\u9650=50:#e15759",
  "c.refresh": "\u518D\u63CF\u753B",
  "c.save_svg": "SVG \u30D5\u30A1\u30A4\u30EB\u3068\u3057\u3066\u4FDD\u5B58",
  "c.saved": "{0} \u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F",
  "c.skip_last": "\u672B\u5C3E\u306E\u9664\u5916\u884C\u6570",
  "c.skip_last_help": "\u5408\u8A08\u884C\u306A\u3069\u3092\u9664\u5916\u3059\u308B\u3068\u304D\u306B\u6307\u5B9A\u3057\u307E\u3059\u3002",
  "c.table": "\u53C2\u7167\u3059\u308B\u8868",
  "c.table_help": "\u3053\u306E\u30CE\u30FC\u30C8\u306E\u8868\u306E\u540D\u524D\u3001\u307E\u305F\u306F\u5225\u30CE\u30FC\u30C8\u306A\u3089 [\u30CE\u30FC\u30C8\u540D]\u540D\u524D\u3002\u7A7A\u6B04\u306A\u3089\u76F4\u524D\u306E\u8868",
  "c.title": "\u30BF\u30A4\u30C8\u30EB",
  "c.trend": "\u8FD1\u4F3C\u66F2\u7DDA",
  "c.trend_none": "\u306A\u3057",
  "c.trend_linear": "\u7DDA\u5F62",
  "c.trend_poly2": "\u591A\u9805\u5F0F\uFF082 \u6B21\uFF09",
  "c.trend_exp": "\u6307\u6570",
  "c.trend_log": "\u5BFE\u6570",
  "c.trend_movavg": "\u79FB\u52D5\u5E73\u5747",
  "c.type": "\u30B0\u30E9\u30D5\u306E\u7A2E\u985E",
  "c.type_bar": "\u7E26\u68D2",
  "c.type_hbar": "\u6A2A\u68D2",
  "c.type_stacked": "\u7A4D\u307F\u4E0A\u3052\u7E26\u68D2",
  "c.type_line": "\u6298\u308C\u7DDA",
  "c.type_scatter": "\u6563\u5E03\u56F3",
  "c.type_pie": "\u5186",
  "c.type_donut": "\u30C9\u30FC\u30CA\u30C4",
  "c.type_area": "\u9762",
  "c.type_histogram": "\u30D2\u30B9\u30C8\u30B0\u30E9\u30E0",
  "c.type_box": "\u7BB1\u3072\u3052\u56F3",
  "c.type_radar": "\u30EC\u30FC\u30C0\u30FC",
  "c.type_combo": "\u8907\u5408\uFF08\u68D2\uFF0B\u6298\u308C\u7DDA\uFF09",
  "c.type_pareto": "\u30D1\u30EC\u30FC\u30C8\u56F3",
  "c.warn_column": "\u5217\u300C{0}\u300D\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
  "c.warn_no_numbers": "\u9078\u629E\u3057\u305F\u5217\u306B\u6570\u5024\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "c.width": "\u5E45\uFF08px\uFF09",
  "c.x": "\u9805\u76EE\uFF08X\uFF09\u306E\u5217",
  "c.x_max": "X \u8EF8\u306E\u6700\u5927\u5024",
  "c.x_min": "X \u8EF8\u306E\u6700\u5C0F\u5024",
  "c.x_title": "X \u8EF8\u30BF\u30A4\u30C8\u30EB",
  "c.y": "\u5024\u306E\u5217",
  "c.y2": "\u7B2C 2 \u8EF8\u306E\u5217",
  "c.y2_title": "\u7B2C 2 \u8EF8\u30BF\u30A4\u30C8\u30EB",
  "c.y_max": "Y \u8EF8\u306E\u6700\u5927\u5024",
  "c.y_min": "Y \u8EF8\u306E\u6700\u5C0F\u5024",
  "c.y_title": "Y \u8EF8\u30BF\u30A4\u30C8\u30EB",
  "c.y_unit": "Y \u8EF8\u306E\u5358\u4F4D",
  "e.apply": "\u9069\u7528",
  "e.bold": "\u592A\u5B57",
  "e.bottom": "\u4E0B",
  "e.cell_style_title": "\u30BB\u30EB\u306E\u30B9\u30BF\u30A4\u30EB",
  "e.center": "\u4E2D\u592E",
  "e.cmd_cell_style": "\u30BB\u30EB\u306E\u30B9\u30BF\u30A4\u30EB\uFF08\u914D\u7F6E\u30FB\u30B5\u30A4\u30BA\u30FB\u4F59\u767D\u30FB\u6298\u308A\u8FD4\u3057\uFF09\u2026",
  "e.cmd_check_validation": "\u3053\u306E\u8868\u306E\u5165\u529B\u898F\u5247\u3092\u30C1\u30A7\u30C3\u30AF",
  "e.cmd_clear_formats": "\u66F8\u5F0F\u306E\u30AF\u30EA\u30A2",
  "e.cmd_export_csv": "\u8868\u3092 CSV \u30D5\u30A1\u30A4\u30EB\u306B\u66F8\u304D\u51FA\u3059",
  "e.cmd_export_tsv": "\u8868\u3092 TSV \u30D5\u30A1\u30A4\u30EB\u306B\u66F8\u304D\u51FA\u3059",
  "e.cmd_export_xlsx": "\u8868\u3092 Excel\uFF08.xlsx\uFF09\u30D5\u30A1\u30A4\u30EB\u306B\u66F8\u304D\u51FA\u3059",
  "e.cmd_import_file": "CSV / TSV / Excel \u30D5\u30A1\u30A4\u30EB\u3092\u8868\u3068\u3057\u3066\u8AAD\u307F\u8FBC\u3080\u2026",
  "e.cmd_insert_chart": "\u30B0\u30E9\u30D5\u3092\u633F\u5165\u2026",
  "e.cmd_recalc": "\u518D\u8A08\u7B97\uFF08TODAY\u30FBNOW\u30FB\u4ED6\u30CE\u30FC\u30C8\u53C2\u7167\uFF09",
  "e.cmd_table_id": "\u8868\u306E\u540D\u524D\u2026",
  "e.cmd_validation": "\u3053\u306E\u5217\u306E\u5165\u529B\u898F\u5247\u2026",
  "e.conflict_notice": "Power Tables Enhanced: \u5143\u306E Power Tables \u30D7\u30E9\u30B0\u30A4\u30F3\u3082\u6709\u52B9\u306B\u306A\u3063\u3066\u3044\u307E\u3059\u3002\u4E21\u65B9\u304C\u540C\u3058\u8868\u3092\u7DE8\u96C6\u3059\u308B\u305F\u3081\u3001\u4E8C\u91CD\u7DE8\u96C6\u3092\u907F\u3051\u308B\u306B\u306F\u3069\u3061\u3089\u304B\u3092\u7121\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "e.decoration": "\u4E0B\u7DDA\u30FB\u53D6\u308A\u6D88\u3057\u7DDA",
  "e.default": "\u65E2\u5B9A",
  "e.font_size": "\u6587\u5B57\u30B5\u30A4\u30BA",
  "e.font_style": "\u659C\u4F53",
  "e.font_weight": "\u592A\u3055",
  "e.formats_cleared": "\u66F8\u5F0F\u3092\u30AF\u30EA\u30A2\u3057\u307E\u3057\u305F\u3002\u5024\u3068\u6570\u5F0F\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002",
  "e.formula_needs_eq": "\u30E6\u30FC\u30B6\u30FC\u5B9A\u7FA9\u306E\u6761\u4EF6\u306F\u300C=\u300D\u3067\u59CB\u3081\u3066\u304F\u3060\u3055\u3044\u3002",
  "e.h_align": "\u6A2A\u4F4D\u7F6E",
  "e.italic": "\u659C\u4F53",
  "e.justify": "\u4E21\u7AEF\u63C3\u3048",
  "e.lang_auto": "Obsidian \u306E\u8A2D\u5B9A\u306B\u5408\u308F\u305B\u308B",
  "e.lang_reload": "\u8A00\u8A9E\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002Obsidian \u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3059\u308B\u304B\u3001\u30D7\u30E9\u30B0\u30A4\u30F3\u3092\u4E00\u5EA6\u30AA\u30D5\u306B\u3057\u3066\u30AA\u30F3\u306B\u3059\u308B\u3068\u53CD\u6620\u3055\u308C\u307E\u3059\u3002",
  "e.left": "\u5DE6",
  "e.line_n": "{0} \u884C\u76EE",
  "e.middle": "\u4E2D\u592E",
  "e.no_table": "\u5148\u306B\u8868\u306E\u4E2D\u306B\u30AB\u30FC\u30BD\u30EB\u3092\u7F6E\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "e.none": "\u306A\u3057",
  "e.normal": "\u6A19\u6E96",
  "e.open_note_first": "\u5148\u306B\u30CE\u30FC\u30C8\u3092\u7DE8\u96C6\u8868\u793A\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "e.padding": "\u4F59\u767D",
  "e.recalc_done": "\u518D\u8A08\u7B97\u3057\u3066\u3044\u307E\u3059\u2026",
  "e.remove_id": "\u540D\u524D\u3092\u524A\u9664",
  "e.remove_rule": "\u898F\u5247\u3092\u524A\u9664",
  "e.reset_styles": "\u3053\u308C\u3089\u306E\u30B9\u30BF\u30A4\u30EB\u3092\u30EA\u30BB\u30C3\u30C8",
  "e.right": "\u53F3",
  "e.scope": "\u9069\u7528\u7BC4\u56F2",
  "e.set_language": "\u8A00\u8A9E / Language",
  "e.set_language_desc": "\u30E1\u30CB\u30E5\u30FC\u30FB\u30C0\u30A4\u30A2\u30ED\u30B0\u30FB\u30E1\u30C3\u30BB\u30FC\u30B8\u306E\u8A00\u8A9E",
  "e.set_language_help": "\u3053\u306E\u7AEF\u672B\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u6570\u5F0F\u306E\u95A2\u6570\u540D\u306F\u3069\u3061\u3089\u306E\u8A00\u8A9E\u3067\u3082\u82F1\u8A9E\u306E\u307E\u307E\u3067\u3059\u3002",
  "e.set_units": "\u5358\u4F4D",
  "e.set_units_desc": "\u6570\u5024\u306E\u5F8C\u308D\u306B\u4ED8\u3051\u3089\u308C\u308B\u5358\u4F4D\uFF08\u30AB\u30F3\u30DE\u533A\u5207\u308A\uFF09",
  "e.set_units_help": "\u300C12.5 mm\u300D\u306E\u3088\u3046\u306A\u30BB\u30EB\u306F\u3001\u6570\u5024 12.5 \u3068\u5358\u4F4D mm \u3068\u3057\u3066\u6271\u308F\u308C\u307E\u3059\u3002\u5358\u4F4D\u306F\u8868\u793A\u7528\u3067\u3001\u5024\u304C\u81EA\u52D5\u63DB\u7B97\u3055\u308C\u308B\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "e.set_validation_warn": "\u5165\u529B\u898F\u5247\u9055\u53CD\u3092\u8B66\u544A\u3059\u308B",
  "e.set_validation_warn_desc": "\u7DE8\u96C6\u3057\u305F\u30BB\u30EB\u304C\u5217\u306E\u5165\u529B\u898F\u5247\u306B\u9055\u53CD\u3057\u305F\u3068\u304D\u306B\u901A\u77E5\u3092\u8868\u793A\u3057\u307E\u3059\u3002",
  "e.set_validation_warn_help": "\u3069\u3061\u3089\u306E\u5834\u5408\u3082\u5024\u306F\u4FDD\u6301\u3055\u308C\u3001\u5165\u529B\u3092\u59A8\u3052\u308B\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "e.strike": "\u53D6\u308A\u6D88\u3057\u7DDA",
  "e.about_desc": "Markdown \u306E\u8868\u3092\u8868\u8A08\u7B97\u30BD\u30D5\u30C8\u306E\u3088\u3046\u306B\u7DE8\u96C6\u3067\u304D\u307E\u3059\u3002\u6570\u5F0F\u3001\u8868\u3092\u307E\u305F\u3050\u53C2\u7167\u3001\u5358\u4F4D\u3001\u5165\u529B\u898F\u5247\u3001\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u3001\u30B0\u30E9\u30D5\u3001CSV / XLSX \u5165\u51FA\u529B\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u3059\u3002Power Tables \u3092\u57FA\u306B\u3057\u3066\u3044\u307E\u3059\u3002",
  "e.about_support": "\uFF08\u958B\u767A\u3092\u652F\u63F4\uFF09\u3002\u652F\u63F4\u30DA\u30FC\u30B8\u306F Power Plugins \u5168\u4F53\u3067\u5171\u901A\u3067\u3059\u3002\u30E1\u30C3\u30BB\u30FC\u30B8\u6B04\u306B {0} \u306E\u540D\u524D\u3068\u3001\u6539\u5584\u3057\u3066\u307B\u3057\u3044\u70B9\u3092\u304A\u66F8\u304D\u304F\u3060\u3055\u3044\u3002\u3053\u308C\u3089\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u306E\u6A5F\u80FD\u306E\u591A\u304F\u306F\u3001\u5229\u7528\u8005\u306E\u30E1\u30C3\u30BB\u30FC\u30B8\u304B\u3089\u751F\u307E\u308C\u307E\u3057\u305F\u3002",
  "e.add_column": "\uFF0B \u5217",
  "e.add_row": "\uFF0B \u884C",
  "e.auto_fit": "\u5217\u5E45\u8ABF\u6574",
  "e.autofilter": "\u30AA\u30FC\u30C8\u30D5\u30A3\u30EB\u30BF\u30FC",
  "e.autosum": "\u30AA\u30FC\u30C8 SUM",
  "e.csv_placeholder": "\u65E5\u4ED8,\u91D1\u984D\n2026/1/1,500\n2026/1/2,1800",
  "e.demo_table": `| <span class="ptb" data-w="140">\u9805\u76EE</span> | \u91D1\u984D | \u72B6\u614B |
| --- | ---: | --- |
| <span class="ptb" style="background:#EFEAFC">\u8A2D\u8A08</span> | $1,200.00 | [x] \u5B8C\u4E86 |
| <span class="ptb" style="color:#0B6BCB">**\u88FD\u4F5C**</span> | $3,400.00 | [ ] \u9032\u884C\u4E2D |
| <span class="ptb ptb-hl" style="background:#BEE9CF">\u516C\u958B</span> | $150.00 | [ ] \u5F85\u6A5F\u4E2D |
| **\u5408\u8A08** | <span class="ptb" data-calc="sum:col">$4,750.00</span> | <span class="ptb" data-f="=COUNTIF(C1:C3,'[x] \u5B8C\u4E86')">1</span> |
| \u624B\u6570\u6599\uFF0810%\uFF09 | =ROUND(B4*0.1,2) | |

\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\uFF1A\u30BB\u30EB\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30B5\u30A4\u30C9\u30D0\u30FC\u3067\u7DE8\u96C6\u3001\u91D1\u984D\u3092\u30C9\u30E9\u30C3\u30B0\u3067\u9078\u629E\u3057\u3066\u96C6\u8A08\u3092\u8868\u793A\u3001\u95B2\u89A7\u30E2\u30FC\u30C9\u3067\u30C1\u30A7\u30C3\u30AF\u30DC\u30C3\u30AF\u30B9\u3092\u5207\u308A\u66FF\u3048\u3001\u30BB\u30EB\u3092\u53F3\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u884C\u30FB\u5217\u3092\u64CD\u4F5C\u3067\u304D\u307E\u3059\u3002
`,
  "e.fill_down_short": "\u30D5\u30A3\u30EB \u2193",
  "e.flt_phrase": "{1} {0}",
  "e.lbl_blank": "\uFF08\u7A7A\u767D\uFF09",
  "e.lbl_empty": "\uFF08\u7A7A\uFF09",
  "e.pen_hint": "{0}\uFF1A\u30BB\u30EB\u306E\u4E0A\u3092\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002Esc \u307E\u305F\u306F\u540C\u3058\u30DC\u30BF\u30F3\u3067\u7D42\u4E86\u3057\u307E\u3059\u3002",
  "e.tab_general": "\u5168\u822C",
  "e.tab_enhanced": "\u62E1\u5F35\u6A5F\u80FD",
  "e.table_id": "\u540D\u524D",
  "e.table_id_help": "\u540D\u524D\u3092\u4ED8\u3051\u308B\u3068\u3001\u6570\u5F0F\u3084\u30B0\u30E9\u30D5\u304B\u3089\u3053\u306E\u8868\u3092\u53C2\u7167\u3067\u304D\u307E\u3059\uFF08\u4F8B: =sales!B2\u3001=SUM([\u30CE\u30FC\u30C8\u540D]sales!B2:B9)\uFF09\u3002\u82F1\u5B57\u30FB\u6570\u5B57\u30FB_\u30FB\u65E5\u672C\u8A9E\u304C\u4F7F\u3048\u307E\u3059\u3002A1 \u306E\u3088\u3046\u306A\u30BB\u30EB\u756A\u5730\u306F\u4F7F\u3048\u307E\u305B\u3093\u3002",
  "e.table_id_invalid": "\u6587\u5B57\u3067\u59CB\u307E\u308B\u82F1\u5B57\u30FB\u6570\u5B57\u30FB_\u30FB\u65E5\u672C\u8A9E\u3092\u4F7F\u3063\u3066\u304F\u3060\u3055\u3044\u3002\u30BB\u30EB\u756A\u5730\u306E\u5F62\u306F\u4F7F\u3048\u307E\u305B\u3093\u3002",
  "e.table_id_taken": "\u3053\u306E\u30CE\u30FC\u30C8\u306E\u5225\u306E\u8868\u304C\u3059\u3067\u306B\u3053\u306E\u540D\u524D\u3092\u4F7F\u3063\u3066\u3044\u307E\u3059\u3002",
  "e.table_id_taken_list": "\u4F7F\u7528\u4E2D\u306E\u540D\u524D: {0}",
  "e.table_id_title": "\u8868\u306E\u540D\u524D",
  "e.top": "\u4E0A",
  "e.unchanged": "\u5909\u66F4\u3057\u306A\u3044",
  "e.underline": "\u4E0B\u7DDA",
  "e.underline_strike": "\u4E0B\u7DDA\u3068\u53D6\u308A\u6D88\u3057\u7DDA",
  "e.v_align": "\u7E26\u4F4D\u7F6E",
  "e.val_formula": "\u30E6\u30FC\u30B6\u30FC\u5B9A\u7FA9\u306E\u6761\u4EF6",
  "e.val_formula_help": "\u6700\u521D\u306E\u30C7\u30FC\u30BF\u884C\uFF082 \u884C\u76EE\uFF09\u3092\u57FA\u6E96\u306B\u66F8\u3044\u305F\u6570\u5F0F\u3002TRUE \u307E\u305F\u306F 0 \u4EE5\u5916\u306A\u3089\u6709\u52B9\u3067\u3059\u3002",
  "e.val_list_help": "\u9078\u629E\u80A2\u306F\u5217\u306E\u30C9\u30ED\u30C3\u30D7\u30C0\u30A6\u30F3\u30EA\u30B9\u30C8\uFF08\u5165\u529B\u898F\u5247\u30EA\u30B9\u30C8\uFF09\u304B\u3089\u53D6\u3089\u308C\u307E\u3059\u3002",
  "e.val_max": "\u6700\u5927\u5024",
  "e.val_max_len": "\u6700\u5927\u6587\u5B57\u6570",
  "e.val_message": "\u30A8\u30E9\u30FC\u30E1\u30C3\u30BB\u30FC\u30B8",
  "e.val_min": "\u6700\u5C0F\u5024",
  "e.val_min_len": "\u6700\u5C0F\u6587\u5B57\u6570",
  "e.val_required": "\u5FC5\u9808\uFF08\u7A7A\u6B04\u4E0D\u53EF\uFF09",
  "e.val_type": "\u5165\u529B\u5024\u306E\u7A2E\u985E",
  "e.val_type_any": "\u3059\u3079\u3066\u306E\u5024",
  "e.val_type_int": "\u6574\u6570",
  "e.val_type_dec": "\u5C0F\u6570",
  "e.val_type_date": "\u65E5\u4ED8",
  "e.val_type_list": "\u30EA\u30B9\u30C8",
  "e.val_type_check": "\u30C1\u30A7\u30C3\u30AF\u30DC\u30C3\u30AF\u30B9",
  "e.val_type_text": "\u6587\u5B57\u5217\uFF08\u9577\u3055\uFF09",
  "e.validation_help": "\u5217\u5168\u4F53\u306B\u9069\u7528\u3055\u308C\u307E\u3059\u3002\u898F\u5247\u306B\u5408\u308F\u306A\u3044\u5024\u3082\u524A\u9664\u3055\u308C\u305A\u3001\u8B66\u544A\u3068\u3057\u3066\u5831\u544A\u3055\u308C\u307E\u3059\u3002",
  "e.validation_title": "\u5165\u529B\u898F\u5247",
  "e.validation_warn": "\u5165\u529B\u898F\u5247: {0}",
  "e.violations_none": "\u3059\u3079\u3066\u306E\u30BB\u30EB\u304C\u5165\u529B\u898F\u5247\u3092\u6E80\u305F\u3057\u3066\u3044\u307E\u3059\u3002",
  "e.violations_title": "\u5165\u529B\u898F\u5247\u30C1\u30A7\u30C3\u30AF: {0} \u4EF6",
  "e.wrap": "\u6298\u308A\u8FD4\u3057",
  "e.wrap_off": "\u6298\u308A\u8FD4\u3055\u306A\u3044",
  "e.wrap_on": "\u6298\u308A\u8FD4\u3059",
  "e.wrap_pre": "\u6539\u884C\u3092\u4FDD\u6301",
  "m.label_column": "{0}\uFF08\u5217\uFF09",
  "m.label_row": "{0}\uFF08\u884C\uFF09",
  "m.ok": "OK",
  "m.sigma_insert": "\u03A3 \u633F\u5165",
  "m.stats_extra": "\u6700\u5C0F {0}   \xB7   \u6700\u5927 {1}   \xB7   \u6570\u5024\u306E\u500B\u6570 {2}   \xB7   \u30BB\u30EB\u6570 {3}",
  "x.encoding": "\u30D5\u30A1\u30A4\u30EB\u3092 {0} \u3068\u3057\u3066\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\u3002",
  "x.exported": "{0} \u306B\u66F8\u304D\u51FA\u3057\u307E\u3057\u305F",
  "x.import_empty": "\u30D5\u30A1\u30A4\u30EB\u306B\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  "x.import_failed": "\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F: {0}",
  "x.imported": "{0} \u884C \xD7 {1} \u5217\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\u3002",
  "x.imported_sheet": "\u6700\u521D\u306E\u30B7\u30FC\u30C8\uFF08\u300C{0}\u300D\uFF09\u3060\u3051\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\u3002",
  "x.note_borders": "\u30BB\u30EB\u306E\u7F6B\u7DDA\u306F\u66F8\u304D\u51FA\u3055\u308C\u307E\u305B\u3093\u3002",
  "x.note_calc": "\u03A3 \u81EA\u52D5\u96C6\u8A08\u306F\u73FE\u5728\u306E\u5024\u3068\u3057\u3066\u66F8\u304D\u51FA\u3055\u308C\u307E\u3059\u3002",
  "x.note_comments": "\u30B3\u30E1\u30F3\u30C8\u306F\u8AAD\u307F\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
  "x.note_cond": "\u6761\u4EF6\u4ED8\u304D\u66F8\u5F0F\u306F\u8AAD\u307F\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
  "x.note_drawings": "\u30B0\u30E9\u30D5\u30FB\u56F3\u5F62\u30FB\u753B\u50CF\u306F\u8AAD\u307F\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
  "x.note_lists": "\u30C9\u30ED\u30C3\u30D7\u30C0\u30A6\u30F3\u30EA\u30B9\u30C8\u306F\u66F8\u304D\u51FA\u3055\u308C\u307E\u305B\u3093\u3002",
  "x.note_merged": "\u7D50\u5408\u30BB\u30EB\u306F\u89E3\u9664\u3055\u308C\u3001\u5024\u306F\u5DE6\u4E0A\u306E\u30BB\u30EB\u306B\u6B8B\u308A\u307E\u3059\u3002",
  "x.note_rules": "\u6761\u4EF6\u4ED8\u304D\u306E\u8272\u3068\u5165\u529B\u898F\u5247\u306F\u66F8\u304D\u51FA\u3055\u308C\u307E\u305B\u3093\u3002\u8868\u793A\u4E2D\u306E\u8272\u306F\u5857\u308A\u3064\u3076\u3057\u3068\u3057\u3066\u6B8B\u308A\u307E\u3059\u3002",
  "x.note_shared_formula": "\u4E00\u90E8\u306E\u5171\u6709\u6570\u5F0F\u306F\u5024\u3068\u3057\u3066\u8AAD\u307F\u8FBC\u307E\u308C\u307E\u3057\u305F\u3002",
  "x.note_sheets": "\u3053\u306E\u30D6\u30C3\u30AF\u306B\u306F {0} \u679A\u306E\u30B7\u30FC\u30C8\u304C\u3042\u308A\u307E\u3059\u3002",
  "x.note_text_only": "CSV/TSV \u306B\u306F\u5024\u306E\u307F\u304C\u5165\u308A\u3001\u8272\u3084\u66F8\u5F0F\u306F\u542B\u307E\u308C\u307E\u305B\u3093\u3002",
  "x.note_theme_colors": "\u30C6\u30FC\u30DE\u30AB\u30E9\u30FC\u306F\u5909\u63DB\u3067\u304D\u306A\u3044\u305F\u3081\u7701\u7565\u3055\u308C\u307E\u3057\u305F\u3002",
  "x.note_validation": "\u30C7\u30FC\u30BF\u306E\u5165\u529B\u898F\u5247\u306F\u8AAD\u307F\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
  "x.note_xref": "\u4ED6\u306E\u8868\u3084\u30CE\u30FC\u30C8\u3092\u53C2\u7167\u3059\u308B\u6570\u5F0F\u306F\u5024\u3068\u3057\u3066\u66F8\u304D\u51FA\u3055\u308C\u307E\u3059\u3002",
  "x.report_intro": "\u6B21\u306E\u6A5F\u80FD\u306F\u5F15\u304D\u7D99\u3052\u307E\u305B\u3093\u3067\u3057\u305F:",
  "f.ABS": "\u7D76\u5BFE\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.ACOS": "\u9006\u4F59\u5F26\uFF08\u30A2\u30FC\u30AF\u30B3\u30B5\u30A4\u30F3\uFF09\u3092\u30E9\u30B8\u30A2\u30F3\u3067\u8FD4\u3057\u307E\u3059\u3002",
  "f.AND": "\u3059\u3079\u3066\u306E\u5F15\u6570\u304C\u771F\u306E\u3068\u304D TRUE \u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.ASIN": "\u9006\u6B63\u5F26\uFF08\u30A2\u30FC\u30AF\u30B5\u30A4\u30F3\uFF09\u3092\u30E9\u30B8\u30A2\u30F3\u3067\u8FD4\u3057\u307E\u3059\u3002",
  "f.ATAN": "\u9006\u6B63\u63A5\uFF08\u30A2\u30FC\u30AF\u30BF\u30F3\u30B8\u30A7\u30F3\u30C8\uFF09\u3092\u30E9\u30B8\u30A2\u30F3\u3067\u8FD4\u3057\u307E\u3059\u3002",
  "f.ATAN2": "\u70B9 (x, y) \u306E X \u8EF8\u304B\u3089\u306E\u89D2\u5EA6\u3092\u30E9\u30B8\u30A2\u30F3\u3067\u8FD4\u3057\u307E\u3059\u3002",
  "f.AVERAGE": "\u6570\u5024\u306E\u5E73\u5747\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.AVERAGEIF": "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u5E73\u5747\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.AVERAGEIFS": "\u3059\u3079\u3066\u306E\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u5E73\u5747\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.AVG": "AVERAGE \u3068\u540C\u3058\u3067\u3059\u3002",
  "f.CEILING": "\u6307\u5B9A\u3057\u305F\u500D\u6570\u306B\u5207\u308A\u4E0A\u3052\u307E\u3059\u3002",
  "f.CONCAT": "\u6587\u5B57\u5217\u3092\u9023\u7D50\u3057\u307E\u3059\u3002",
  "f.COS": "\u89D2\u5EA6\uFF08\u30E9\u30B8\u30A2\u30F3\uFF09\u306E\u4F59\u5F26\uFF08\u30B3\u30B5\u30A4\u30F3\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.COUNT": "\u6570\u5024\u306E\u500B\u6570\u3092\u6570\u3048\u307E\u3059\u3002",
  "f.COUNTA": "\u7A7A\u767D\u3067\u306A\u3044\u30BB\u30EB\u306E\u500B\u6570\u3092\u6570\u3048\u307E\u3059\u3002",
  "f.COUNTBLANK": "\u7A7A\u767D\u30BB\u30EB\u306E\u500B\u6570\u3092\u6570\u3048\u307E\u3059\u3002",
  "f.COUNTIF": "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u500B\u6570\u3092\u6570\u3048\u307E\u3059\u3002",
  "f.COUNTIFS": "\u3059\u3079\u3066\u306E\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u500B\u6570\u3092\u6570\u3048\u307E\u3059\u3002",
  "f.DATE": "\u5E74\u30FB\u6708\u30FB\u65E5\u304B\u3089\u65E5\u4ED8\u3092\u4F5C\u308A\u307E\u3059\u3002",
  "f.DAY": "\u65E5\u4ED8\u306E\u65E5\uFF081\u301C31\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.DAYS": "2 \u3064\u306E\u65E5\u4ED8\u306E\u9593\u306E\u65E5\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.DEGREES": "\u30E9\u30B8\u30A2\u30F3\u3092\u5EA6\u306B\u5909\u63DB\u3057\u307E\u3059\u3002",
  "f.EDATE": "\u6307\u5B9A\u3057\u305F\u6708\u6570\u3060\u3051\u524D\u5F8C\u306E\u65E5\u4ED8\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.EOMONTH": "\u6307\u5B9A\u3057\u305F\u6708\u6570\u3060\u3051\u524D\u5F8C\u306E\u6708\u306E\u672B\u65E5\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.EXP": "e \u306E\u3079\u304D\u4E57\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.FALSE": "\u8AD6\u7406\u5024 FALSE \u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.FIND": "\u6587\u5B57\u5217\u306E\u4F4D\u7F6E\u3092\u8FD4\u3057\u307E\u3059\uFF08\u5927\u6587\u5B57\u3068\u5C0F\u6587\u5B57\u3092\u533A\u5225\uFF09\u3002",
  "f.FLOOR": "\u6307\u5B9A\u3057\u305F\u500D\u6570\u306B\u5207\u308A\u6368\u3066\u307E\u3059\u3002",
  "f.HLOOKUP": "\u7BC4\u56F2\u306E\u5148\u982D\u884C\u3092\u6A2A\u65B9\u5411\u306B\u691C\u7D22\u3057\u3001\u6307\u5B9A\u884C\u306E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.HOUR": "\u6642\u523B\u306E\u6642\uFF080\u301C23\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.IF": "\u6761\u4EF6\u304C\u771F\u306A\u3089 1 \u3064\u76EE\u3001\u507D\u306A\u3089 2 \u3064\u76EE\u306E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.IFERROR": "\u5024\u304C\u30A8\u30E9\u30FC\u306E\u3068\u304D\u4EE3\u308F\u308A\u306E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.IFS": "\u6700\u521D\u306B\u771F\u306B\u306A\u3063\u305F\u6761\u4EF6\u306B\u5BFE\u5FDC\u3059\u308B\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.INDEX": "\u7BC4\u56F2\u5185\u306E\u6307\u5B9A\u3057\u305F\u884C\u30FB\u5217\u306E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.INT": "\u5C0F\u6570\u70B9\u4EE5\u4E0B\u3092\u5207\u308A\u6368\u3066\u3066\u6574\u6570\u306B\u3057\u307E\u3059\u3002",
  "f.LARGE": "k \u756A\u76EE\u306B\u5927\u304D\u3044\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.LEFT": "\u6587\u5B57\u5217\u306E\u5148\u982D\u304B\u3089\u6307\u5B9A\u3057\u305F\u6587\u5B57\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.LEN": "\u6587\u5B57\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.LN": "\u81EA\u7136\u5BFE\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.LOG": "\u5BFE\u6570\u3092\u8FD4\u3057\u307E\u3059\uFF08\u65E2\u5B9A\u306F\u5E95 10\uFF09\u3002",
  "f.LOG10": "\u5E38\u7528\u5BFE\u6570\uFF08\u5E95 10\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.LOWER": "\u6587\u5B57\u5217\u3092\u5C0F\u6587\u5B57\u306B\u3057\u307E\u3059\u3002",
  "f.MATCH": "\u7BC4\u56F2\u5185\u3067\u5024\u304C\u4F55\u756A\u76EE\u306B\u3042\u308B\u304B\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MAX": "\u6700\u5927\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MAXIFS": "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u6700\u5927\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MEDIAN": "\u4E2D\u592E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MID": "\u6587\u5B57\u5217\u306E\u9014\u4E2D\u304B\u3089\u6307\u5B9A\u3057\u305F\u6587\u5B57\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MIN": "\u6700\u5C0F\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MINIFS": "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u6700\u5C0F\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MINUTE": "\u6642\u523B\u306E\u5206\uFF080\u301C59\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MOD": "\u5272\u308A\u7B97\u306E\u4F59\u308A\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.MONTH": "\u65E5\u4ED8\u306E\u6708\uFF081\u301C12\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.NETWORKDAYS": "2 \u3064\u306E\u65E5\u4ED8\u306E\u9593\u306E\u7A3C\u50CD\u65E5\u6570\uFF08\u6708\u301C\u91D1\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.NOT": "TRUE \u3068 FALSE \u3092\u53CD\u8EE2\u3057\u307E\u3059\u3002",
  "f.NOW": "\u73FE\u5728\u306E\u65E5\u6642\u3092\u8FD4\u3057\u307E\u3059\uFF08\u518D\u8A08\u7B97\u6642\u306B\u66F4\u65B0\uFF09\u3002",
  "f.OR": "\u3044\u305A\u308C\u304B\u306E\u5F15\u6570\u304C\u771F\u306A\u3089 TRUE \u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.PI": "\u5186\u5468\u7387 \u03C0 \u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.POWER": "\u3079\u304D\u4E57\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.PRODUCT": "\u6570\u5024\u306E\u7A4D\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.PROPER": "\u5404\u5358\u8A9E\u306E\u5148\u982D\u3092\u5927\u6587\u5B57\u306B\u3057\u307E\u3059\u3002",
  "f.RADIANS": "\u5EA6\u3092\u30E9\u30B8\u30A2\u30F3\u306B\u5909\u63DB\u3057\u307E\u3059\u3002",
  "f.RANK": "\u6570\u5024\u306E\u9806\u4F4D\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.REPT": "\u6587\u5B57\u5217\u3092\u6307\u5B9A\u56DE\u6570\u7E70\u308A\u8FD4\u3057\u307E\u3059\u3002",
  "f.RIGHT": "\u6587\u5B57\u5217\u306E\u672B\u5C3E\u304B\u3089\u6307\u5B9A\u3057\u305F\u6587\u5B57\u6570\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.ROUND": "\u6307\u5B9A\u3057\u305F\u6841\u6570\u306B\u56DB\u6368\u4E94\u5165\u3057\u307E\u3059\u3002",
  "f.ROUNDDOWN": "\u6307\u5B9A\u3057\u305F\u6841\u6570\u306B\u5207\u308A\u6368\u3066\u307E\u3059\u3002",
  "f.ROUNDUP": "\u6307\u5B9A\u3057\u305F\u6841\u6570\u306B\u5207\u308A\u4E0A\u3052\u307E\u3059\u3002",
  "f.SEARCH": "\u6587\u5B57\u5217\u306E\u4F4D\u7F6E\u3092\u8FD4\u3057\u307E\u3059\uFF08\u5927\u6587\u5B57\u3068\u5C0F\u6587\u5B57\u3092\u533A\u5225\u3057\u306A\u3044\uFF09\u3002",
  "f.SECOND": "\u6642\u523B\u306E\u79D2\uFF080\u301C59\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SIGN": "\u6570\u5024\u306E\u7B26\u53F7\uFF081\u30FB0\u30FB-1\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SIN": "\u89D2\u5EA6\uFF08\u30E9\u30B8\u30A2\u30F3\uFF09\u306E\u6B63\u5F26\uFF08\u30B5\u30A4\u30F3\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SMALL": "k \u756A\u76EE\u306B\u5C0F\u3055\u3044\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SPARKLINE": "\u6587\u5B57\u3067\u63CF\u304F\u5C0F\u3055\u306A\u68D2\u30B0\u30E9\u30D5\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SQRT": "\u5E73\u65B9\u6839\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.STDEV": "\u6A19\u672C\u6A19\u6E96\u504F\u5DEE\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.STDEVP": "\u6BCD\u96C6\u56E3\u306E\u6A19\u6E96\u504F\u5DEE\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SUBSTITUTE": "\u6587\u5B57\u5217\u3092\u7F6E\u63DB\u3057\u307E\u3059\u3002",
  "f.SUBTOTAL": "\u30D5\u30A3\u30EB\u30BF\u30FC\u3067\u975E\u8868\u793A\u306E\u884C\u3092\u9664\u3044\u3066\u96C6\u8A08\u3057\u307E\u3059\u3002",
  "f.SUM": "\u6570\u5024\u306E\u5408\u8A08\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SUMIF": "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u5408\u8A08\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SUMIFS": "\u3059\u3079\u3066\u306E\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30BB\u30EB\u306E\u5408\u8A08\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SUMPRODUCT": "\u5BFE\u5FDC\u3059\u308B\u8981\u7D20\u306E\u7A4D\u306E\u5408\u8A08\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.SWITCH": "\u5F0F\u306E\u5024\u306B\u4E00\u81F4\u3059\u308B\u7D50\u679C\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.TAN": "\u89D2\u5EA6\uFF08\u30E9\u30B8\u30A2\u30F3\uFF09\u306E\u6B63\u63A5\uFF08\u30BF\u30F3\u30B8\u30A7\u30F3\u30C8\uFF09\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.TEXTJOIN": "\u533A\u5207\u308A\u6587\u5B57\u3092\u631F\u3093\u3067\u6587\u5B57\u5217\u3092\u9023\u7D50\u3057\u307E\u3059\u3002",
  "f.TODAY": "\u4ECA\u65E5\u306E\u65E5\u4ED8\u3092\u8FD4\u3057\u307E\u3059\uFF08\u518D\u8A08\u7B97\u6642\u306B\u66F4\u65B0\uFF09\u3002",
  "f.TRIM": "\u4F59\u5206\u306A\u7A7A\u767D\u3092\u53D6\u308A\u9664\u304D\u307E\u3059\u3002",
  "f.TRUE": "\u8AD6\u7406\u5024 TRUE \u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.UPPER": "\u6587\u5B57\u5217\u3092\u5927\u6587\u5B57\u306B\u3057\u307E\u3059\u3002",
  "f.VALUE": "\u6587\u5B57\u5217\u3092\u6570\u5024\u306B\u5909\u63DB\u3057\u307E\u3059\u3002",
  "f.VAR": "\u6A19\u672C\u5206\u6563\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.VARP": "\u6BCD\u96C6\u56E3\u306E\u5206\u6563\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.VLOOKUP": "\u7BC4\u56F2\u306E\u5148\u982D\u5217\u3092\u7E26\u65B9\u5411\u306B\u691C\u7D22\u3057\u3001\u6307\u5B9A\u5217\u306E\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.WEEKDAY": "\u66DC\u65E5\u3092\u6570\u5024\u3067\u8FD4\u3057\u307E\u3059\uFF081 = \u65E5\u66DC\u65E5\uFF09\u3002",
  "f.WORKDAY": "\u6307\u5B9A\u3057\u305F\u7A3C\u50CD\u65E5\u6570\u3060\u3051\u5F8C\uFF08\u524D\uFF09\u306E\u65E5\u4ED8\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.XLOOKUP": "\u5024\u3092\u691C\u7D22\u3057\u3001\u5225\u306E\u7BC4\u56F2\u306E\u5BFE\u5FDC\u3059\u308B\u5024\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "f.YEAR": "\u65E5\u4ED8\u306E\u5E74\u3092\u8FD4\u3057\u307E\u3059\u3002",
  "e.menu_enhanced": "\u62E1\u5F35\u6A5F\u80FD",
  "e.cmd_freeze": "\u5217\u306E\u56FA\u5B9A\u2026",
  "e.cmd_hide_column": "\u3053\u306E\u5217\u3092\u975E\u8868\u793A",
  "e.cmd_show_columns": "\u975E\u8868\u793A\u306E\u5217\u3092\u3059\u3079\u3066\u8868\u793A",
  "e.freeze_title": "\u5217\u306E\u56FA\u5B9A",
  "e.freeze_help": "\u6A2A\u30B9\u30AF\u30ED\u30FC\u30EB\u3057\u3066\u3082\u5148\u982D\u306E\u5217\u304C\u8868\u793A\u3055\u308C\u305F\u307E\u307E\u306B\u306A\u308A\u307E\u3059\u3002\u8A2D\u5B9A\u306F\u8868\u306B\u4FDD\u5B58\u3055\u308C\u3001\u5909\u308F\u308B\u306E\u306F\u8868\u793A\u3060\u3051\u3067\u3059\u3002",
  "e.freeze_count": "\u56FA\u5B9A\u3059\u308B\u5217",
  "e.freeze_none": "\u306A\u3057",
  "e.freeze_n": "{0} \u5217\uFF08{1} \u5217\u307E\u3067\uFF09",
  "e.column_hidden": "{0} \u5217\u3092\u975E\u8868\u793A\u306B\u3057\u307E\u3057\u305F\u3002\u30C7\u30FC\u30BF\u306F\u30CE\u30FC\u30C8\u306B\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002\u300C\u975E\u8868\u793A\u306E\u5217\u3092\u3059\u3079\u3066\u8868\u793A\u300D\u3067\u5143\u306B\u623B\u305B\u307E\u3059\u3002",
  "e.cannot_hide_all": "\u6700\u5F8C\u306E\u8868\u793A\u5217\u306F\u975E\u8868\u793A\u306B\u3067\u304D\u307E\u305B\u3093\u3002",
  "e.fmt_scientific": "\u6307\u6570",
  "e.fmt_elapsed": "\u7D4C\u904E\u6642\u9593",
  "e.fmt_custom": "\u30E6\u30FC\u30B6\u30FC\u5B9A\u7FA9",
  "e.fmt_elapsed_base": "\u30BB\u30EB\u306E\u5024\u306E\u5358\u4F4D",
  "e.fmt_elapsed_h": "\u6642\u9593 \u2192 h:mm:ss",
  "e.fmt_elapsed_m": "\u5206 \u2192 h:mm:ss",
  "e.fmt_elapsed_s": "\u79D2 \u2192 h:mm:ss",
  "e.fmt_elapsed_help": "\u6642\u9593\u306F 24 \u3067\u6298\u308A\u8FD4\u3057\u307E\u305B\u3093\u300227.5 \u6642\u9593\u306F 27:30:00 \u3068\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
  "e.fmt_unit": "\u5358\u4F4D",
  "e.fmt_unit_help": "\u6570\u5024\u306E\u5F8C\u308D\u306B\u8868\u793A\u3057\u307E\u3059\uFF08\u8868\u793A\u306E\u307F\uFF09\u3002\u5024\u304C\u63DB\u7B97\u3055\u308C\u308B\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
  "e.fmt_pattern": "\u8868\u793A\u5F62\u5F0F\u30B3\u30FC\u30C9",
  "e.fmt_pattern_help": 'Excel \u3068\u540C\u69D8\u306E\u30B3\u30FC\u30C9: 0 # , . % E+00 "\u6587\u5B57\u5217"\u3001; \u306E\u5F8C\u308D\u306B\u8CA0\u6570\u7528\u306E\u30BB\u30AF\u30B7\u30E7\u30F3\uFF08\u6B63;\u8CA0\uFF09'
};

// src/i18n/index.ts
var TABLES = { en: EN, ja: JA };
var LANG_STORAGE_KEY = "power-tables-enhanced:lang";
function storage() {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}
function obsidianLang() {
  try {
    const api = require("obsidian");
    const lang = api.getLanguage?.();
    if (lang) return lang.toLowerCase();
  } catch {
  }
  try {
    const lang = storage()?.getItem("language");
    if (lang) return lang.toLowerCase();
  } catch {
  }
  const moment = globalThis.moment;
  return (moment?.locale?.() || "en").toLowerCase();
}
function resolveLang(setting) {
  if (setting === "en" || setting === "ja") return setting;
  return obsidianLang().startsWith("ja") ? "ja" : "en";
}
function loadLangSetting() {
  let v;
  try {
    v = storage()?.getItem(LANG_STORAGE_KEY);
  } catch {
  }
  return v === "auto" || v === "ja" || v === "en" ? v : "auto";
}
var current = resolveLang(loadLangSetting());
function storeLangSetting(setting) {
  storage()?.setItem(LANG_STORAGE_KEY, setting);
}
function t(key, ...params) {
  const s = TABLES[current][key] ?? EN[key] ?? key;
  if (!params.length) return s;
  return s.replace(/\{(\d+)\}/g, (m, i) => {
    const v = params[+i];
    return v === void 0 ? m : String(v);
  });
}
function hasKey(key) {
  return key in EN;
}

// src/enhanced/fnhelp.ts
var FN_SIGNATURES = {
  ABS: "ABS(number)",
  ACOS: "ACOS(number)",
  AND: "AND(logical1, [logical2], \u2026)",
  ASIN: "ASIN(number)",
  ATAN: "ATAN(number)",
  ATAN2: "ATAN2(x, y)",
  AVERAGE: "AVERAGE(number1, [number2], \u2026)",
  AVERAGEIF: "AVERAGEIF(range, criteria, [average_range])",
  AVERAGEIFS: "AVERAGEIFS(average_range, range1, criteria1, \u2026)",
  AVG: "AVG(number1, [number2], \u2026)",
  CEILING: "CEILING(number, [significance])",
  CONCAT: "CONCAT(text1, [text2], \u2026)",
  COS: "COS(angle)",
  COUNT: "COUNT(value1, [value2], \u2026)",
  COUNTA: "COUNTA(value1, [value2], \u2026)",
  COUNTBLANK: "COUNTBLANK(range)",
  COUNTIF: "COUNTIF(range, criteria)",
  COUNTIFS: "COUNTIFS(range1, criteria1, \u2026)",
  DATE: "DATE(year, month, day)",
  DAY: "DAY(date)",
  DAYS: "DAYS(end_date, start_date)",
  DEGREES: "DEGREES(angle)",
  EDATE: "EDATE(start_date, months)",
  EOMONTH: "EOMONTH(start_date, months)",
  EXP: "EXP(number)",
  FALSE: "FALSE()",
  FIND: "FIND(find_text, within_text, [start])",
  FLOOR: "FLOOR(number, [significance])",
  HLOOKUP: "HLOOKUP(lookup_value, range, row_index, [approximate])",
  HOUR: "HOUR(time)",
  IF: "IF(condition, value_if_true, [value_if_false])",
  IFERROR: "IFERROR(value, value_if_error)",
  IFS: "IFS(condition1, value1, [condition2, value2], \u2026)",
  INDEX: "INDEX(range, row, [column])",
  INT: "INT(number)",
  LARGE: "LARGE(range, k)",
  LEFT: "LEFT(text, [count])",
  LEN: "LEN(text)",
  LN: "LN(number)",
  LOG: "LOG(number, [base])",
  LOG10: "LOG10(number)",
  LOWER: "LOWER(text)",
  MATCH: "MATCH(lookup_value, range, [match_type])",
  MAX: "MAX(number1, [number2], \u2026)",
  MAXIFS: "MAXIFS(max_range, range1, criteria1, \u2026)",
  MEDIAN: "MEDIAN(number1, [number2], \u2026)",
  MID: "MID(text, start, count)",
  MIN: "MIN(number1, [number2], \u2026)",
  MINIFS: "MINIFS(min_range, range1, criteria1, \u2026)",
  MINUTE: "MINUTE(time)",
  MOD: "MOD(number, divisor)",
  MONTH: "MONTH(date)",
  NETWORKDAYS: "NETWORKDAYS(start_date, end_date, [holidays])",
  NOT: "NOT(logical)",
  NOW: "NOW()",
  OR: "OR(logical1, [logical2], \u2026)",
  PI: "PI()",
  POWER: "POWER(number, power)",
  PRODUCT: "PRODUCT(number1, [number2], \u2026)",
  PROPER: "PROPER(text)",
  RADIANS: "RADIANS(angle)",
  RANK: "RANK(number, range, [ascending])",
  REPT: "REPT(text, times)",
  RIGHT: "RIGHT(text, [count])",
  ROUND: "ROUND(number, digits)",
  ROUNDDOWN: "ROUNDDOWN(number, digits)",
  ROUNDUP: "ROUNDUP(number, digits)",
  SEARCH: "SEARCH(find_text, within_text, [start])",
  SECOND: "SECOND(time)",
  SIGN: "SIGN(number)",
  SIN: "SIN(angle)",
  SMALL: "SMALL(range, k)",
  SPARKLINE: "SPARKLINE(range)",
  SQRT: "SQRT(number)",
  STDEV: "STDEV(number1, [number2], \u2026)",
  STDEVP: "STDEVP(number1, [number2], \u2026)",
  SUBSTITUTE: "SUBSTITUTE(text, old_text, new_text, [instance])",
  SUBTOTAL: "SUBTOTAL(function_num, range)",
  SUM: "SUM(number1, [number2], \u2026)",
  SUMIF: "SUMIF(range, criteria, [sum_range])",
  SUMIFS: "SUMIFS(sum_range, range1, criteria1, \u2026)",
  SUMPRODUCT: "SUMPRODUCT(range1, [range2], \u2026)",
  SWITCH: "SWITCH(expression, value1, result1, \u2026, [default])",
  TAN: "TAN(angle)",
  TEXTJOIN: "TEXTJOIN(delimiter, ignore_empty, text1, \u2026)",
  TODAY: "TODAY()",
  TRIM: "TRIM(text)",
  TRUE: "TRUE()",
  UPPER: "UPPER(text)",
  VALUE: "VALUE(text)",
  VAR: "VAR(number1, [number2], \u2026)",
  VARP: "VARP(number1, [number2], \u2026)",
  VLOOKUP: "VLOOKUP(lookup_value, range, column_index, [approximate])",
  WEEKDAY: "WEEKDAY(date, [type])",
  WORKDAY: "WORKDAY(start_date, days, [holidays])",
  XLOOKUP: "XLOOKUP(lookup_value, lookup_range, return_range, [if_not_found])",
  YEAR: "YEAR(date)"
};
function fnDescription(name) {
  return hasKey(`f.${name}`) ? t(`f.${name}`) : "";
}
function activeCall(text, caret) {
  const stack = [];
  let quote = null;
  const src = text.slice(0, caret);
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      const name = /([A-Za-z][A-Za-z0-9]*)\s*$/.exec(src.slice(0, i))?.[1]?.toUpperCase() ?? "";
      stack.push({ name, arg: 0 });
    } else if (ch === ")") {
      stack.pop();
    } else if (ch === "," && stack.length) {
      stack[stack.length - 1].arg++;
    }
  }
  for (let k = stack.length - 1; k >= 0; k--) if (stack[k].name) return stack[k];
  return null;
}
function signatureParts(name, arg) {
  const sig = FN_SIGNATURES[name];
  if (!sig) return null;
  const inner = sig.slice(sig.indexOf("(") + 1, sig.lastIndexOf(")"));
  const args = inner ? inner.split(/,\s*/) : [];
  let active = arg;
  if (active >= args.length) {
    const dots = args.lastIndexOf("\u2026");
    active = dots > 0 ? dots - 1 : args.length - 1;
  } else if (args[active] === "\u2026") active = Math.max(0, active - 1);
  return { head: name, args: args.map((text, i) => ({ text, active: i === active })) };
}
var colNum = (letters) => {
  let n = 0;
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
};
function formulaRefBoxes(src) {
  if (!src.startsWith("=")) return [];
  const text = src.replace(/"[^"]*"|'[^']*'/g, (m2) => " ".repeat(m2.length));
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const re = /(\]?[A-Za-z_\u3040-\u30ff\u3400-\u9fff][\w\u3040-\u30ff\u3400-\u9fff]*!)?\$?([A-Za-z]{1,3})\$?(\d{1,6})(?::\$?([A-Za-z]{1,3})\$?(\d{1,6}))?(?![\w(])/g;
  let m;
  while (m = re.exec(text)) {
    if (m[1]) continue;
    const before = text[m.index - 1] ?? "";
    if (/[\w.]/.test(before)) continue;
    const a = { r: +m[3] - 1, c: colNum(m[2]) };
    const b = m[4] ? { r: +m[5] - 1, c: colNum(m[4]) } : a;
    const box2 = { r1: Math.min(a.r, b.r), c1: Math.min(a.c, b.c), r2: Math.max(a.r, b.r), c2: Math.max(a.c, b.c) };
    const key = `${box2.r1},${box2.c1},${box2.r2},${box2.c2}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(box2);
  }
  return out;
}

// src/enhanced/features.ts
var import_obsidian = require("obsidian");

// src/cells.ts
function parseRow(raw) {
  const m = raw.match(/^(\s*(?:>\s*)*)([\s\S]*)$/);
  if (!m) return null;
  const prefix = m[1];
  const body = m[2];
  if (!body.startsWith("|")) return null;
  const pieces = [];
  const pipeRawPos = [];
  let cur = "";
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === "\\") {
      cur += ch;
      if (i + 1 < body.length) {
        cur += body[i + 1];
        i++;
      }
      continue;
    }
    if (ch === "|") {
      pieces.push(cur);
      pipeRawPos.push(prefix.length + i);
      cur = "";
      continue;
    }
    cur += ch;
  }
  pieces.push(cur);
  if (pieces.length < 2) return null;
  const hasTrail = pieces[pieces.length - 1].trim() === "";
  const cellCount = pieces.length - 1 - (hasTrail ? 1 : 0);
  if (cellCount < 1) return null;
  const cells = pieces.slice(1, 1 + cellCount);
  const isDelim = cells.every((c) => /^\s*:?-+:?\s*$/.test(c));
  return { prefix, pieces, hasTrail, isDelim, cellCount, pipeRawPos };
}
function colFromCh(row, ch) {
  let n = 0;
  for (const p of row.pipeRawPos) if (p < ch) n++;
  return Math.max(0, Math.min(row.cellCount - 1, n - 1));
}
var SPAN_RE = /^\s*<span class="(ptb[^"]*)"((?:\s+(?:style|data-sum|data-calc|data-f|data-b|data-fmt|data-w|data-rule|data-tbl|data-flt|data-list)="[^"]*")*)\s*>([\s\S]*)<\/span>\s*$/;
function parseCellContent(raw) {
  const m = raw.match(SPAN_RE);
  if (!m) {
    return {
      bg: null,
      fg: null,
      calc: null,
      formula: null,
      borders: null,
      fmt: null,
      hl: false,
      w: null,
      rule: null,
      tbl: null,
      flt: null,
      list: null,
      css: null,
      inner: raw.trim()
    };
  }
  const cls = m[1];
  const attrs = m[2] ?? "";
  const style = attrs.match(/style="([^"]*)"/)?.[1] ?? "";
  const bg = style.match(/background(?:-color)?:\s*([^;]+)/)?.[1]?.trim() ?? null;
  const fg = style.match(/(?:^|;)\s*color:\s*([^;]+)/)?.[1]?.trim() ?? null;
  const calcM = attrs.match(/data-calc="(sum|avg|min|max|count):(col|row)"/);
  const sumM = attrs.match(/data-sum="(column|row)"/);
  const calc = calcM ? { fn: calcM[1], dir: calcM[2] === "col" ? "column" : "row" } : sumM ? { fn: "sum", dir: sumM[1] } : null;
  const formula = attrs.match(/data-f="([^"]*)"/)?.[1] ?? null;
  const borders = attrs.match(/data-b="([^"]*)"/)?.[1] || null;
  const fmt2 = attrs.match(/data-fmt="([^"]*)"/)?.[1] || null;
  const hl = /\bptb-hl\b/.test(cls);
  const w = attrs.match(/data-w="(\d{2,4})"/)?.[1] ?? null;
  const rule = attrs.match(/data-rule="([^"]*)"/)?.[1] || null;
  const tbl = attrs.match(/data-tbl="([^"]*)"/)?.[1] || null;
  const flt2 = attrs.match(/data-flt="([^"]*)"/)?.[1] || null;
  const list2 = attrs.match(/data-list="([^"]*)"/)?.[1] || null;
  const css = extraCss(style);
  return { bg, fg, calc, formula, borders, fmt: fmt2, hl, w, rule, tbl, flt: flt2, list: list2, css, inner: m[3] };
}
function shortHex(c) {
  const m = c.trim().match(/^#([0-9a-fA-F]{6})$/);
  if (!m) return c.trim();
  const h = m[1];
  if (h[0] === h[1] && h[2] === h[3] && h[4] === h[5]) return ("#" + h[0] + h[2] + h[4]).toUpperCase();
  return c.trim();
}
function buildCellContent(inner, bg, fg, calc = null, formula = null, borders = null, fmt2 = null, hl = false, cols = {}) {
  const { w = null, rule = null, tbl = null, flt: flt2 = null, list: list2 = null } = cols;
  const css = cols.css ? sanitizeCss(cols.css) : "";
  const b = borders ? borders.replace(/[^a-zA-Z=~.#]/g, "") : "";
  const width = w && /^\d{2,4}$/.test(w) ? w : null;
  if (!bg && !fg && !calc && !formula && !b && !fmt2 && !width && !rule && !tbl && !flt2 && !list2 && !css) return inner;
  let attrs = `class="ptb${hl && bg ? " ptb-hl" : ""}"`;
  if (calc) attrs += ` data-calc="${calc.fn}:${calc.dir === "column" ? "col" : "row"}"`;
  if (formula) attrs += ` data-f="${formula.replace(/"/g, "'")}"`;
  if (b) attrs += ` data-b="${b}"`;
  if (fmt2) attrs += ` data-fmt="${fmt2.replace(/"/g, "")}"`;
  if (width) attrs += ` data-w="${width}"`;
  if (rule) attrs += ` data-rule="${rule.replace(/"/g, "")}"`;
  if (tbl) attrs += ` data-tbl="${tbl.replace(/"/g, "")}"`;
  if (flt2) attrs += ` data-flt="${flt2.replace(/"/g, "")}"`;
  if (list2) attrs += ` data-list="${list2.replace(/"/g, "")}"`;
  let style = "";
  if (bg) style += `background:${shortHex(bg)};`;
  if (fg) style += `color:${shortHex(fg)};`;
  if (css) style += css.endsWith(";") ? css : css + ";";
  if (style) attrs += ` style="${style.slice(0, -1)}"`;
  return `<span ${attrs}>${inner}</span>`;
}
function sanitizeColor(c) {
  return c.replace(/[^#a-zA-Z0-9(),.%\s-]/g, "").trim();
}
var CSS_ALLOWED = {
  "font-weight": /^(bold|normal|[1-9]00)$/,
  "font-style": /^(italic|normal)$/,
  "text-decoration": /^(underline|line-through|underline line-through|none)$/,
  "font-size": /^\d{1,3}(\.\d+)?(px|em|rem|%)$/,
  "text-align": /^(left|center|right|justify)$/,
  "vertical-align": /^(top|middle|bottom)$/,
  padding: /^\d{1,2}(px|em)( \d{1,2}(px|em)){0,3}$/,
  "white-space": /^(normal|nowrap|pre-wrap)$/,
  "border-radius": /^\d{1,2}px$/
};
function extraCss(style) {
  const out = [];
  const decls = /* @__PURE__ */ new Map();
  for (const part of style.split(";")) {
    const i = part.indexOf(":");
    if (i < 0) continue;
    const k = part.slice(0, i).trim().toLowerCase();
    const v = part.slice(i + 1).trim();
    if (CSS_ALLOWED[k] && CSS_ALLOWED[k].test(v)) decls.set(k, v);
  }
  for (const k of Object.keys(CSS_ALLOWED)) if (decls.has(k)) out.push(`${k}:${decls.get(k)}`);
  return out.length ? out.join(";") : null;
}
function sanitizeCss(css) {
  return extraCss(css) ?? "";
}
function cssProp(css, prop) {
  if (!css) return null;
  for (const part of css.split(";")) {
    const i = part.indexOf(":");
    if (i > 0 && part.slice(0, i).trim() === prop) return part.slice(i + 1).trim();
  }
  return null;
}
function withCssProp(css, prop, value) {
  const parts = (css ?? "").split(";").filter((p) => p.trim() && p.slice(0, p.indexOf(":")).trim() !== prop);
  if (value != null) parts.push(`${prop}:${value}`);
  return extraCss(parts.join(";"));
}
function normalizeText(s) {
  return s.replace(/<[^>]*>/g, "").replace(/^\s*\[( |x|X)\]\s*/, "").replace(/!?\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/\[([^\]]*)\]\(([^)]*)\)/g, "$1").replace(/\\([\\|*_~`])/g, "$1").replace(/[*_~=`$]/g, "").replace(/\s+/g, " ").trim();
}
function locateLine(lines, t2) {
  const rowAt = (i) => {
    if (i < 0 || i >= lines.length) return null;
    const r = parseRow(lines[i]);
    return r && !r.isDelim ? r : null;
  };
  const exact = rowAt(t2.line);
  if (t2.expect == null) return exact ? t2.line : null;
  const want = normalizeText(t2.expect);
  if (want) {
    for (const d of [0, -1, 1, -2, 2, -3, 3]) {
      const i = t2.line + d;
      const r = rowAt(i);
      if (!r || t2.col >= r.cellCount) continue;
      if (normalizeText(r.pieces[t2.col + 1]) === want) return i;
    }
    const hits = [];
    for (let i = 0; i < lines.length; i++) {
      const r = rowAt(i);
      if (!r || t2.col >= r.cellCount) continue;
      if (normalizeText(r.pieces[t2.col + 1]) === want) hits.push(i);
    }
    if (hits.length > 1) hits.sort((a, b) => Math.abs(a - t2.line) - Math.abs(b - t2.line));
    if (hits.length) return hits[0];
  }
  return exact && t2.col < exact.cellCount ? t2.line : null;
}
function planEdits(lines, target, patch, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    let start = ln2;
    let end = ln2;
    while (start > 0 && parseRow(lines[start - 1])) start--;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const old = r.pieces[c + 1];
      const parsed = parseCellContent(old);
      const nbg = patch.bg === void 0 ? parsed.bg : patch.bg;
      const nfg = patch.fg === void 0 ? parsed.fg : patch.fg;
      const nhl = patch.bg === void 0 ? parsed.hl : patch.bg ? patch.hl ?? false : false;
      const nborders = patch.borders === void 0 ? parsed.borders : patch.borders;
      const nfmt = patch.fmt === void 0 ? parsed.fmt : patch.fmt;
      const next = ` ${buildCellContent(parsed.inner, nbg, nfg, parsed.calc, parsed.formula, nborders, nfmt, nhl, parsed)} `;
      if (next !== old) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function cursorForCol(lineText, col) {
  const rr = parseRow(lineText);
  if (!rr) return 0;
  const cIdx = Math.min(col, rr.cellCount - 1);
  let off = rr.prefix.length;
  for (let k = 0; k <= cIdx; k++) off += rr.pieces[k].length + 1;
  const piece = rr.pieces[cIdx + 1];
  const im = piece.match(/^\s*<span[^>]*>/);
  return off + (im ? im[0].length : piece.length - piece.trimStart().length);
}
var DEFAULT_UNITS = [
  "\u03BCm",
  "um",
  "mm",
  "cm",
  "m",
  "km",
  "in",
  "ft",
  "mg",
  "g",
  "kg",
  "t",
  "N",
  "kN",
  "N\xB7m",
  "N\u30FBm",
  "Nm",
  "kN\xB7m",
  "kgf",
  "MPa",
  "kPa",
  "Pa",
  "GPa",
  "bar",
  "mm/s",
  "m/s",
  "m/min",
  "km/h",
  "m/s\xB2",
  "m/s2",
  "mm/s\xB2",
  "rpm",
  "min\u207B\xB9",
  "Hz",
  "kHz",
  "W",
  "kW",
  "MW",
  "V",
  "kV",
  "A",
  "mA",
  "\u03A9",
  "k\u03A9",
  "Wh",
  "kWh",
  "J",
  "kJ",
  "\u2103",
  "\xB0C",
  "K",
  "\xB0",
  "rad",
  "s",
  "ms",
  "min",
  "h",
  "L",
  "mL",
  "m\xB2",
  "m\xB3",
  "mm\xB2",
  "mm\xB3",
  "cm\xB2",
  "cm\xB3",
  "dB",
  "lx",
  "pcs",
  "\u500B",
  "\u672C",
  "\u679A",
  "\u53F0",
  "\u5F0F",
  "\u4EBA",
  "\u65E5",
  "\u6642\u9593",
  "\u5206",
  "\u79D2",
  "\u5186"
];
var unitRegistry = [...DEFAULT_UNITS];
var unitRe = null;
function parseUnitSetting(v) {
  return v.split(/[,\n、]/).map((s) => s.trim()).filter((s) => s && s.length <= 12 && !/[\d|<>"]/.test(s));
}
function setUnitRegistry(units) {
  unitRegistry = [...new Set(units.map((u) => u.trim()).filter(Boolean))];
  unitRe = null;
}
function unitPattern() {
  if (unitRe) return unitRe;
  const esc = [...unitRegistry].sort((a, b) => b.length - a.length).map((u) => u.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"));
  unitRe = new RegExp(`^(.*?\\d)\\s*(${esc.join("|")})$`, "u");
  return unitRe;
}
function splitUnit(s) {
  if (!unitRegistry.length) return null;
  const m = unitPattern().exec(s.trim());
  return m ? { num: m[1], unit: m[2] } : null;
}
var TIGHT_UNITS = /* @__PURE__ */ new Set(["\xB0", "\u2103", "\xB0C", "\u2032", "\u2033", "\u500B", "\u672C", "\u679A", "\u53F0", "\u5F0F", "\u4EBA", "\u65E5", "\u6642\u9593", "\u5206", "\u79D2", "\u5186"]);
function withUnit(text, unit) {
  if (!unit) return text;
  return TIGHT_UNITS.has(unit) ? `${text}${unit}` : `${text} ${unit}`;
}
function parseNumeric(raw) {
  let s = raw.replace(/<[^>]*>/g, "").replace(/[*_~=`]/g, "").trim();
  if (!s) return null;
  let neg = false;
  if (/^\(.*\)$/.test(s)) {
    neg = true;
    s = s.slice(1, -1).trim();
  }
  if (s.startsWith("-")) {
    neg = !neg;
    s = s.slice(1).trim();
  }
  let currency = "";
  const cm = s.match(/^(\p{Sc}{1,3})\s*/u);
  if (cm) {
    currency = cm[1];
    s = s.slice(cm[0].length);
  }
  if (s.startsWith("-")) {
    neg = !neg;
    s = s.slice(1).trim();
  }
  let unit;
  const um = splitUnit(s);
  if (um) {
    unit = um.unit;
    s = um.num.trim();
  }
  let pct = false;
  if (s.endsWith("%")) {
    pct = true;
    s = s.slice(0, -1).trim();
  }
  s = s.replace(/,/g, "");
  const sci = /^(\d+(?:\.\d+)?)[eE]([+-]?\d+)$/.exec(s);
  if (!sci && !/^(\d+(\.\d+)?|\.\d+)$/.test(s)) return null;
  let decimals = sci ? Math.max(0, (sci[1].split(".")[1]?.length ?? 0) - +sci[2]) : s.includes(".") ? s.split(".")[1].length : 0;
  let value = parseFloat(s);
  if (!isFinite(value)) return null;
  if (pct) {
    value = value / 100;
    decimals += 2;
  }
  if (neg) value = -value;
  return unit ? { value, decimals: Math.min(decimals, 10), currency, unit } : { value, decimals: Math.min(decimals, 10), currency };
}
function computeCalc(lines, ln2, col, spec) {
  const rowLn = parseRow(lines[ln2]);
  if (!rowLn || rowLn.isDelim) return { count: 0, formatted: "" };
  const nums = [];
  if (spec.dir === "row") {
    for (let c = 0; c < rowLn.cellCount; c++) {
      if (c === col) continue;
      const n = parseNumeric(parseCellContent(rowLn.pieces[c + 1]).inner);
      if (n) nums.push(n);
    }
  } else {
    let start = ln2;
    let end = ln2;
    while (start > 0 && parseRow(lines[start - 1])) start--;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    let delimIdx = -1;
    for (let i = start; i <= end; i++) {
      const r = parseRow(lines[i]);
      if (r?.isDelim) {
        delimIdx = i;
        break;
      }
    }
    for (let i = start; i <= end; i++) {
      if (i === ln2 || i <= delimIdx) continue;
      const r = parseRow(lines[i]);
      if (!r || r.isDelim || col >= r.cellCount) continue;
      const n = parseNumeric(parseCellContent(r.pieces[col + 1]).inner);
      if (n) nums.push(n);
    }
  }
  if (!nums.length) return { count: 0, formatted: "" };
  let decimals = 0;
  for (const n of nums) decimals = Math.max(decimals, n.decimals);
  decimals = Math.min(decimals, 4);
  const currency = nums.every((n) => n.currency && n.currency === nums[0].currency) ? nums[0].currency : "";
  const fmt2 = (v, dec) => (v < 0 ? "-" : "") + currency + Math.abs(v).toFixed(dec);
  const values = nums.map((n) => n.value);
  const total = values.reduce((a, v) => a + v, 0);
  let formatted;
  switch (spec.fn) {
    case "count":
      formatted = String(nums.length);
      break;
    case "avg":
      formatted = fmt2(total / nums.length, Math.max(decimals, 2));
      break;
    case "min":
      formatted = fmt2(Math.min(...values), decimals);
      break;
    case "max":
      formatted = fmt2(Math.max(...values), decimals);
      break;
    default:
      formatted = fmt2(total, decimals);
  }
  return { count: nums.length, formatted };
}
function planToggleCalc(lines, target, spec) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const rowLn = parseRow(lines[ln2]);
  if (!rowLn || rowLn.isDelim) return null;
  const col = Math.min(target.col, rowLn.cellCount - 1);
  const parsed = parseCellContent(rowLn.pieces[col + 1]);
  if (parsed.calc && parsed.calc.fn === spec.fn && parsed.calc.dir === spec.dir) {
    rowLn.pieces[col + 1] = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
    const text2 = rowLn.prefix + rowLn.pieces.join("|");
    return {
      edits: [{ line: ln2, text: text2 }],
      cursorLine: ln2,
      cursorCh: cursorForCol(text2, col),
      count: -1,
      formatted: parsed.inner,
      toggledOff: true,
      switched: false
    };
  }
  const res = computeCalc(lines, ln2, col, spec);
  if (!res.count) {
    return { edits: [], cursorLine: ln2, cursorCh: 0, count: 0, formatted: "", toggledOff: false, switched: false };
  }
  rowLn.pieces[col + 1] = ` ${buildCellContent(res.formatted, parsed.bg, parsed.fg, spec, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
  const text = rowLn.prefix + rowLn.pieces.join("|");
  return {
    edits: [{ line: ln2, text }],
    cursorLine: ln2,
    cursorCh: cursorForCol(text, col),
    count: res.count,
    formatted: res.formatted,
    toggledOff: false,
    switched: parsed.calc != null
  };
}
function planFreezeCalc(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const rowLn = parseRow(lines[ln2]);
  if (!rowLn || rowLn.isDelim) return null;
  const col = Math.min(target.col, rowLn.cellCount - 1);
  const parsed = parseCellContent(rowLn.pieces[col + 1]);
  if (!parsed.calc) {
    return { edits: [], cursorLine: ln2, cursorCh: 0, count: 0, formatted: "", toggledOff: false, switched: false };
  }
  rowLn.pieces[col + 1] = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
  const text = rowLn.prefix + rowLn.pieces.join("|");
  return {
    edits: [{ line: ln2, text }],
    cursorLine: ln2,
    cursorCh: cursorForCol(text, col),
    count: -1,
    formatted: parsed.inner,
    toggledOff: true,
    switched: false
  };
}
function stickySpecAt(lines, ln2, col, ownTag) {
  if (ownTag && !ownTag.startsWith("row:")) {
    const s = fmtFromTag(ownTag);
    if (s) return s;
  }
  const r = parseRow(lines[ln2]);
  if (r) {
    for (let c = 0; c < r.cellCount; c++) {
      const f = parseCellContent(r.pieces[c + 1]).fmt;
      if (f?.startsWith("row:")) {
        const s = fmtFromTag(f.slice(4));
        if (s) return s;
      }
    }
  }
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0 || ln2 <= delimIdx) return null;
  const hr = parseRow(lines[start]);
  if (hr && !hr.isDelim && col < hr.cellCount) {
    const f = parseCellContent(hr.pieces[col + 1]).fmt;
    if (f && !f.startsWith("row:")) return fmtFromTag(f);
  }
  return null;
}
function styleLiveValue(lines, ln2, col, parsed, value) {
  const spec = stickySpecAt(lines, ln2, col, parsed.fmt);
  let fg = parsed.fg;
  if (!spec || spec.kind === "date" || spec.kind === "time") return { text: value, fg };
  const n = parseNumeric(value);
  if (!n) return { text: value, fg };
  const red = n.value < 0 && (spec.negative === "red" || spec.negative === "redparen");
  if (red) fg = NEG_RED;
  else if ((fg ?? "").toUpperCase() === NEG_RED) fg = null;
  return { text: formatBySpec(n.value, spec), fg };
}
var noteTableResolver = null;
var formulaClock = () => /* @__PURE__ */ new Date();
function setNoteTableResolver(fn) {
  noteTableResolver = fn;
}
var CLOCK_RE = /\b(TODAY|NOW)\s*\(/i;
var clockRefresh = false;
function withClockRefresh(fn) {
  clockRefresh = true;
  try {
    return fn();
  } finally {
    clockRefresh = false;
  }
}
function docFormulaContext(lines, ln2) {
  let tables = null;
  return {
    now: () => formulaClock(),
    resolve(note, id) {
      if (note) {
        const rows = noteTableResolver?.(note, id) ?? null;
        return rows ? { rows } : null;
      }
      tables ?? (tables = listTables(lines));
      const t2 = tables.find((x) => x.id === id);
      if (!t2) return null;
      if (ln2 >= t2.start && ln2 <= t2.end) return { rows: [], self: true };
      const g = tableGrid(lines, t2.start);
      return g ? { rows: g.rows } : null;
    }
  };
}
function recalcCalcs(lines) {
  const work = lines.slice();
  return withBoundsMemo(work, () => recalcCalcsIn(lines, work));
}
function recalcCalcsIn(lines, work) {
  const touched = /* @__PURE__ */ new Set();
  const grids = /* @__PURE__ */ new Map();
  const tableAt = (i) => {
    const { start } = tableBounds(work, i);
    let t2 = grids.get(start);
    if (!t2) {
      const g = tableGrid(work, i);
      if (!g) return null;
      t2 = { grid: g, rowOf: new Map(g.lineNos.map((ln2, k) => [ln2, k])) };
      grids.set(start, t2);
    }
    return t2;
  };
  for (let pass = 0; pass < 5; pass++) {
    let dirty = false;
    for (let i = 0; i < work.length; i++) {
      const quick = work[i].includes('data-sum="') || work[i].includes('data-calc="') || work[i].includes('data-f="') || work[i].includes("=");
      if (!quick) continue;
      const r = parseRow(work[i]);
      if (!r || r.isDelim) continue;
      let lineChanged = false;
      let tbl;
      for (let c = 0; c < r.cellCount; c++) {
        const parsed = parseCellContent(r.pieces[c + 1]);
        if (parsed.calc) {
          const res = computeCalc(work, i, c, parsed.calc);
          if (!res.count) continue;
          const st2 = styleLiveValue(work, i, c, parsed, res.formatted);
          const em = splitEmphasis(parsed.inner);
          const wrapped = em.lead + st2.text + em.trail;
          if (wrapped === parsed.inner && st2.fg === parsed.fg) continue;
          r.pieces[c + 1] = ` ${buildCellContent(wrapped, parsed.bg, st2.fg, parsed.calc, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
          lineChanged = true;
          continue;
        }
        const formula = parsed.formula ?? (looksLikeFormula(parsed.inner) ? parsed.inner : null);
        if (!formula) continue;
        if (parsed.formula && !clockRefresh && CLOCK_RE.test(formula)) continue;
        if (tbl === void 0) tbl = tableAt(i);
        if (!tbl) continue;
        if (tbl.hidden === void 0) tbl.hidden = filteredRows(work, i);
        let value = "#ERR";
        try {
          value = formatFormulaResult(
            evalFormula(formula, tbl.grid.rows, tbl.rowOf.get(i) ?? -1, c, tbl.hidden, docFormulaContext(work, i))
          );
        } catch (e) {
          value = formulaErrorText(e);
        }
        const st = styleLiveValue(work, i, c, parsed, value);
        const emf = splitEmphasis(parsed.formula ? parsed.inner : "");
        const wrappedF = emf.lead + st.text + emf.trail;
        if (parsed.formula && wrappedF === parsed.inner && st.fg === parsed.fg) continue;
        r.pieces[c + 1] = ` ${buildCellContent(wrappedF, parsed.bg, st.fg, null, formula, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
        lineChanged = true;
      }
      if (lineChanged) {
        work[i] = r.prefix + r.pieces.join("|");
        touched.add(i);
        dirty = true;
        const t2 = grids.get(tableBounds(work, i).start);
        const k = t2?.rowOf.get(i);
        if (t2 && k != null) {
          t2.grid.rows[k] = Array.from({ length: r.cellCount }, (_, cc) => parseCellContent(r.pieces[cc + 1]).inner);
          t2.hidden = void 0;
        }
      }
    }
    if (!dirty) break;
  }
  return [...touched].map((line) => ({ line, text: work[line] })).filter((e) => e.text !== lines[e.line]);
}
var DATE_RE = /^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{2,4})$|^(\d{4})-(\d{1,2})-(\d{1,2})$/;
function sortKey(rawPiece) {
  const inner = normalizeText(parseCellContent(rawPiece).inner);
  if (!inner) return { rank: 3, num: 0, str: "" };
  const n = parseNumeric(inner);
  if (n) return { rank: 0, num: n.value, str: "" };
  const d = inner.match(DATE_RE);
  if (d) {
    const ts = d[4] ? Date.UTC(+d[4], +d[5] - 1, +d[6]) : Date.UTC(+(d[3].length === 2 ? "20" + d[3] : d[3]), +d[1] - 1, +d[2]);
    if (!isNaN(ts)) return { rank: 1, num: ts, str: "" };
  }
  return { rank: 2, num: 0, str: inner.toLowerCase() };
}
function planSort(lines, target, dir) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  let start = ln2;
  let end = ln2;
  while (start > 0 && parseRow(lines[start - 1])) start--;
  while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
  let delimIdx = -1;
  for (let i = start; i <= end; i++) {
    if (parseRow(lines[i])?.isDelim) {
      delimIdx = i;
      break;
    }
  }
  if (delimIdx < 0 || delimIdx >= end) return null;
  const bodyStart = delimIdx + 1;
  const rows = [];
  for (let i = bodyStart; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) return null;
    const pinned = r.pieces.slice(1, 1 + r.cellCount).some((p) => parseCellContent(p).calc != null);
    const piece = col < r.cellCount ? r.pieces[col + 1] : "";
    rows.push({ text: lines[i], key: sortKey(piece), idx: i, pinned });
  }
  const sign = dir === "asc" ? 1 : -1;
  const sortable = rows.filter((r) => !r.pinned);
  sortable.sort((a, b) => {
    const ka = a.key;
    const kb = b.key;
    if (ka.rank === 3 !== (kb.rank === 3)) return ka.rank === 3 ? 1 : -1;
    let c = 0;
    if (ka.rank !== kb.rank) c = ka.rank - kb.rank;
    else if (ka.rank === 2) c = ka.str < kb.str ? -1 : ka.str > kb.str ? 1 : 0;
    else c = ka.num < kb.num ? -1 : ka.num > kb.num ? 1 : 0;
    if (c === 0) return a.idx - b.idx;
    return c * sign;
  });
  const newOrder = [...sortable, ...rows.filter((r) => r.pinned)];
  const edits = [];
  newOrder.forEach((r, k) => {
    const lineNo = bodyStart + k;
    if (lines[lineNo] !== r.text) edits.push({ line: lineNo, text: r.text });
  });
  const hdr = gridRowOfLine(lines, start, bodyStart);
  const map = Array.from({ length: hdr + rows.length }, (_, i) => i);
  newOrder.forEach((r, k) => {
    map[hdr + (r.idx - bodyStart)] = hdr + k;
  });
  const shifted = withRefShift(lines, edits, { start, end }, { axis: "row", kind: "permute", map });
  const cursorLine = Math.min(Math.max(ln2, bodyStart), end);
  return { edits: shifted, cursorLine, cursorCh: cursorForCol(lines[cursorLine], col), rows: sortable.length };
}
function planMoveRow(lines, target, delta) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return null;
  const col = Math.min(target.col, r.cellCount - 1);
  let start = ln2;
  let end = ln2;
  while (start > 0 && parseRow(lines[start - 1])) start--;
  while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
  let delimIdx = -1;
  for (let i = start; i <= end; i++) {
    if (parseRow(lines[i])?.isDelim) {
      delimIdx = i;
      break;
    }
  }
  const bodyStart = delimIdx >= 0 ? delimIdx + 1 : start + 1;
  const to = ln2 + delta;
  if (ln2 < bodyStart || to < bodyStart || to > end) {
    return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
  }
  const edits = [
    { line: Math.min(ln2, to), text: lines[Math.max(ln2, to)] },
    { line: Math.max(ln2, to), text: lines[Math.min(ln2, to)] }
  ];
  const map = Array.from({ length: gridRowOfLine(lines, start, end + 1) }, (_, i) => i);
  const a = gridRowOfLine(lines, start, ln2);
  const b = gridRowOfLine(lines, start, to);
  map[a] = b;
  map[b] = a;
  const shifted = withRefShift(lines, edits, { start, end }, { axis: "row", kind: "permute", map });
  return { edits: shifted, cursorLine: to, cursorCh: cursorForCol(lines[ln2], col) };
}
function planMoveColumn(lines, target, delta) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const to = col + delta;
  if (to < 0 || to >= anchor.cellCount) {
    return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
  }
  let start = ln2;
  let end = ln2;
  while (start > 0 && parseRow(lines[start - 1])) start--;
  while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
  const edits = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || col >= r.cellCount || to >= r.cellCount) continue;
    const tmp = r.pieces[col + 1];
    r.pieces[col + 1] = r.pieces[to + 1];
    r.pieces[to + 1] = tmp;
    const text = r.prefix + r.pieces.join("|");
    if (text !== lines[i]) edits.push({ line: i, text });
  }
  const map = Array.from({ length: Math.max(anchor.cellCount, col + 1, to + 1) }, (_, i) => i);
  map[col] = to;
  map[to] = col;
  const shifted = withRefShift(lines, edits, { start, end }, { axis: "col", kind: "permute", map });
  const lnText = shifted.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits: shifted, cursorLine: ln2, cursorCh: cursorForCol(lnText, to) };
}
function toggleMark(inner, style) {
  if (!inner) return inner;
  if (style === "bold") {
    const m2 = inner.match(/^\*\*([\s\S]+)\*\*$/);
    return m2 ? m2[1] : `**${inner}**`;
  }
  if (style === "strike") {
    const m2 = inner.match(/^~~([\s\S]+)~~$/);
    return m2 ? m2[1] : `~~${inner}~~`;
  }
  const m = inner.match(/^\*([^*]|[^*][\s\S]*[^*])\*$/);
  return m ? m[1] : `*${inner}*`;
}
function planTextStyle(lines, target, style, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    let start = ln2;
    let end = ln2;
    while (start > 0 && parseRow(lines[start - 1])) start--;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      if (!parsed.inner) continue;
      const next = ` ${buildCellContent(toggleMark(parsed.inner, style), parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function delimIndexAt(lines, ln2) {
  let start = ln2;
  let end = ln2;
  while (start > 0 && parseRow(lines[start - 1])) start--;
  while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
  for (let i = start; i <= end; i++) {
    if (parseRow(lines[i])?.isDelim) return i;
  }
  return -1;
}
function columnAlign(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const delimIdx = delimIndexAt(lines, ln2);
  if (delimIdx < 0) return null;
  const r = parseRow(lines[delimIdx]);
  const cell = r.pieces[Math.min(target.col, r.cellCount - 1) + 1].trim();
  const lead = cell.startsWith(":");
  const trail = cell.endsWith(":");
  if (lead && trail) return "center";
  if (lead) return "left";
  if (trail) return "right";
  return null;
}
function planAlign(lines, target, align) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const delimIdx = delimIndexAt(lines, ln2);
  if (delimIdx < 0) return null;
  const r = parseRow(lines[delimIdx]);
  const col = Math.min(target.col, r.cellCount - 1);
  r.pieces[col + 1] = align === "left" ? " :--- " : align === "center" ? " :---: " : " ---: ";
  const text = r.prefix + r.pieces.join("|");
  const edits = text === lines[delimIdx] ? [] : [{ line: delimIdx, text }];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
}
function alignToLogical(align, rtl) {
  if (align === "center") return "center";
  return align === "left" === rtl ? "end" : "start";
}
function splitEmphasis(text) {
  const { lead, trail } = emphasisWrap(text);
  return {
    lead: text.slice(0, lead),
    core: text.slice(lead, text.length - trail),
    trail: trail ? text.slice(-trail) : ""
  };
}
function emphasisWrap(text) {
  let lead = 0;
  let trail = 0;
  let inner = text;
  for (; ; ) {
    const m = inner.match(/^(\*\*)([\s\S]+)(\*\*)$/) ?? inner.match(/^(~~)([\s\S]+)(~~)$/) ?? inner.match(/^(\*)([^*]|[^*][\s\S]*[^*])(\*)$/);
    if (!m) break;
    lead += m[1].length;
    trail += m[3].length;
    inner = m[2];
  }
  return { lead, trail };
}
function parseCellLink(raw) {
  const s = raw.trim();
  const wiki = /^\[\[([^\]|]+)(?:\|([^\]]*))?\]\]$/.exec(s);
  if (wiki) return { label: (wiki[2] ?? wiki[1]).trim(), url: wiki[1].trim(), kind: "wiki" };
  const md = /^\[([^\]]*)\]\((.*)\)$/.exec(s);
  if (md) return { label: md[1].trim(), url: md[2].trim(), kind: "md" };
  if (/^(?:[a-z][a-z0-9+.-]*:\/\/|mailto:|www\.)[^\s|<>]+$/i.test(s)) return { label: s, url: s, kind: "bare" };
  return null;
}
function buildCellLink(label, url, kind = "md") {
  if (kind === "wiki") return label && label !== url ? `[[${url}|${label}]]` : `[[${url}]]`;
  if (kind === "bare" && label === url) return url;
  return `[${label}](${url})`;
}
var QUICK_TAGS = {
  auto: null,
  number: "n:2:1:minus",
  currency: "c:$:2:minus",
  percent: "p:2",
  date: "d:mdy"
};
function formatValue(value, decimals, fmt2) {
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  switch (fmt2) {
    case "number":
      return sign + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case "currency":
      return sign + "$" + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case "percent":
      return sign + (abs * 100).toLocaleString("en-US", { maximumFractionDigits: 2 }) + "%";
    default:
      return sign + String(abs);
  }
}
function planFormatNumber(lines, target, fmt2, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    let start = ln2;
    let end = ln2;
    while (start > 0 && parseRow(lines[start - 1])) start--;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      let next;
      if (parsed.calc || parsed.formula) {
        const tag = QUICK_TAGS[fmt2];
        if ((parsed.fmt ?? null) === tag) continue;
        next = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, tag, parsed.hl, parsed)} `;
      } else if (fmt2 === "date") {
        const p = parseDateCell(parsed.inner.trim());
        if (!p) continue;
        next = ` ${buildCellContent(formatDateSpec(p, "mdy"), parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
      } else {
        const n = parseNumeric(parsed.inner);
        if (!n) continue;
        next = ` ${buildCellContent(formatValue(n.value, n.decimals, fmt2), parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
      }
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
var NEG_RED = "#F00";
function grouped(abs, decimals, thousands) {
  return abs.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: thousands
  });
}
function formatBySpec(value, spec) {
  if (spec.kind === "scientific") return withUnit(formatScientific(value, spec.decimals), spec.unit);
  if (spec.kind === "elapsed") return formatElapsed(value, spec.elapsedBase ?? "h");
  if (spec.kind === "custom") return withUnit(formatCustom(value, spec.pattern ?? "0"), spec.unit);
  const neg = value < 0;
  const abs = Math.abs(value);
  const core0 = spec.kind === "percent" ? grouped(abs * 100, spec.decimals, false) + "%" : spec.kind === "currency" ? spec.symbol + grouped(abs, spec.decimals, true) : grouped(abs, spec.decimals, spec.thousands);
  const core = spec.kind === "number" ? withUnit(core0, spec.unit) : core0;
  if (!neg) return core;
  return spec.negative === "paren" || spec.negative === "redparen" ? `(${core})` : `-${core}`;
}
function formatScientific(value, decimals) {
  if (value === 0) return 0 .toFixed(decimals) + "E+00";
  const [m, e] = value.toExponential(Math.max(0, Math.min(10, decimals))).split("e");
  const exp = parseInt(e, 10);
  return `${m}E${exp < 0 ? "-" : "+"}${String(Math.abs(exp)).padStart(2, "0")}`;
}
function formatElapsed(value, base) {
  const neg = value < 0;
  let secs = Math.round(Math.abs(value) * (base === "h" ? 3600 : base === "m" ? 60 : 1));
  const h = Math.floor(secs / 3600);
  secs -= h * 3600;
  const m = Math.floor(secs / 60);
  const s = secs - m * 60;
  return `${neg ? "-" : ""}${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function formatCustom(value, pattern) {
  const sections = splitSections(pattern);
  let pat = sections[0];
  let v = value;
  if (value < 0 && sections.length > 1) {
    pat = sections[1];
    v = Math.abs(value);
  }
  const lit = [];
  const body = pat.replace(/'([^']*)'|"([^"]*)"|\\(.)/g, (_m, a, b, c) => {
    lit.push(a ?? b ?? c ?? "");
    return String.fromCharCode(57344 + lit.length - 1);
  });
  const m = /[0#][0#,]*(\.[0#]+)?(%)?(E[+-]0+)?/.exec(body);
  if (!m) return String(value);
  const decimals = m[1] ? m[1].length - 1 : 0;
  const thousands = m[0].split(".")[0].includes(",");
  let core;
  if (m[3]) core = formatScientific(v, decimals).replace(/E([+-])(\d+)/, (_x, sg, d) => `E${sg}${d.padStart(m[3].length - 2, "0")}`);
  else {
    const n = m[2] ? v * 100 : v;
    const minInt = (m[0].split(".")[0].match(/0/g) ?? []).length;
    let body0 = grouped(Math.abs(n), decimals, thousands);
    const intLen = body0.split(".")[0].replace(/,/g, "").length;
    if (minInt > intLen) body0 = "0".repeat(minInt - intLen) + body0;
    core = (n < 0 ? "-" : "") + body0 + (m[2] ? "%" : "");
  }
  const out = body.slice(0, m.index) + core + body.slice(m.index + m[0].length);
  return out.replace(/[\ue000-\uf8ff]/g, (ch) => lit[ch.charCodeAt(0) - 57344] ?? "");
}
function splitSections(p) {
  const out = [];
  let cur = "";
  let q = null;
  for (const ch of p) {
    if (q) {
      cur += ch;
      if (ch === q) q = null;
    } else if (ch === "'" || ch === '"') {
      q = ch;
      cur += ch;
    } else if (ch === ";") {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}
var MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var TEXT_DATE_RE = /^(?:[A-Za-z]+,\s+)?([A-Za-z]{3,})\.?\s+(\d{1,2}),?\s+(\d{4})$/;
function parseDateCell(raw) {
  const s = raw.trim();
  let p = null;
  const m = s.match(DATE_RE);
  if (m) {
    p = m[4] ? { y: +m[4], m: +m[5], d: +m[6] } : { y: m[3].length === 2 ? +("20" + m[3]) : +m[3], m: +m[1], d: +m[2] };
  } else {
    const t2 = s.match(TEXT_DATE_RE);
    if (t2) {
      const mi = MONTH_NAMES.findIndex((n) => n.toLowerCase().startsWith(t2[1].toLowerCase()));
      if (mi >= 0) p = { y: +t2[3], m: mi + 1, d: +t2[2] };
    }
  }
  if (!p || p.m < 1 || p.m > 12 || p.d < 1 || p.d > 31) return null;
  return p;
}
var DATE_PATTERNS = ["mdy", "mdy2", "mdy0", "iso", "mon", "month", "wkd", "weekday"];
var pad2 = (n) => String(n).padStart(2, "0");
function formatDateSpec(p, pattern) {
  const dow = new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay();
  switch (pattern) {
    case "mdy":
      return `${p.m}/${p.d}/${p.y}`;
    case "mdy2":
      return `${p.m}/${p.d}/${pad2(p.y % 100)}`;
    case "mdy0":
      return `${pad2(p.m)}/${pad2(p.d)}/${p.y}`;
    case "iso":
      return `${p.y}-${pad2(p.m)}-${pad2(p.d)}`;
    case "mon":
      return `${MONTH_NAMES[p.m - 1].slice(0, 3)} ${p.d}, ${p.y}`;
    case "month":
      return `${MONTH_NAMES[p.m - 1]} ${p.d}, ${p.y}`;
    case "wkd":
      return `${WEEKDAY_NAMES[dow].slice(0, 3)}, ${MONTH_NAMES[p.m - 1].slice(0, 3)} ${p.d}, ${p.y}`;
    case "weekday":
      return `${WEEKDAY_NAMES[dow]}, ${MONTH_NAMES[p.m - 1]} ${p.d}, ${p.y}`;
  }
}
var TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp][Mm])?$/;
function parseTimeCell(raw) {
  const m = raw.trim().match(TIME_RE);
  if (!m) return null;
  let h = +m[1];
  const min = +m[2];
  const s = m[3] != null ? +m[3] : null;
  const ap = m[4]?.toLowerCase() ?? null;
  if (ap) {
    if (h < 1 || h > 12) return null;
    h = h % 12 + (ap.startsWith("p") ? 12 : 0);
  }
  if (h > 23 || min > 59 || s != null && s > 59) return null;
  return { h, min, s };
}
var TIME_PATTERNS = ["h12", "h12s", "h24", "h24s"];
function formatTimeSpec(t2, pattern) {
  const ampm = t2.h < 12 ? "AM" : "PM";
  const h12 = t2.h % 12 === 0 ? 12 : t2.h % 12;
  switch (pattern) {
    case "h12":
      return `${h12}:${pad2(t2.min)} ${ampm}`;
    case "h12s":
      return `${h12}:${pad2(t2.min)}:${pad2(t2.s ?? 0)} ${ampm}`;
    case "h24":
      return `${t2.h}:${pad2(t2.min)}`;
    case "h24s":
      return `${t2.h}:${pad2(t2.min)}:${pad2(t2.s ?? 0)}`;
  }
}
function formatPiece(piece, spec) {
  const parsed = parseCellContent(piece);
  if (parsed.calc || parsed.formula) return null;
  const clean = parsed.inner.replace(/<[^>]*>/g, "").replace(/[*_~=`]/g, "").trim();
  let text = null;
  let fg = parsed.fg;
  if (spec.kind === "date") {
    const p = parseDateCell(clean);
    if (p) text = formatDateSpec(p, spec.datePattern);
  } else if (spec.kind === "time") {
    const t2 = parseTimeCell(clean);
    if (t2) text = formatTimeSpec(t2, spec.timePattern);
  } else {
    const n = parseNumeric(parsed.inner);
    if (n) {
      text = formatBySpec(n.value, spec);
      const red = n.value < 0 && (spec.negative === "red" || spec.negative === "redparen");
      if (red) fg = NEG_RED;
      else if ((fg ?? "").toUpperCase() === NEG_RED) fg = null;
    }
  }
  if (text == null) return null;
  const em = splitEmphasis(parsed.inner);
  return ` ${buildCellContent(em.lead + text + em.trail, parsed.bg, fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed)} `;
}
function planFormatCells(lines, target, spec, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    let start = ln2;
    let end = ln2;
    while (start > 0 && parseRow(lines[start - 1])) start--;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const piece = r.pieces[c + 1];
      const parsed = parseCellContent(piece);
      let next;
      if (parsed.calc || parsed.formula) {
        const tag = fmtToTag(spec);
        next = (parsed.fmt ?? null) === tag ? null : ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, tag, parsed.hl, parsed)} `;
      } else {
        next = formatPiece(piece, spec);
      }
      if (next != null && next !== piece) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function planMulti(lines, targets, make) {
  const work = lines.slice();
  const touched = /* @__PURE__ */ new Set();
  let last = null;
  for (const t2 of targets) {
    const p = make(work, t2);
    if (!p) continue;
    last = p;
    for (const e of p.edits) {
      if (e.kind) continue;
      work[e.line] = e.text;
      touched.add(e.line);
    }
  }
  if (!last) return null;
  const edits = [...touched].filter((l) => work[l] !== lines[l]).map((l) => ({ line: l, text: work[l] }));
  return { edits, cursorLine: last.cursorLine, cursorCh: last.cursorCh };
}
var NEG_STYLES = ["minus", "red", "paren", "redparen"];
var FMT_DEFAULTS = {
  decimals: 2,
  thousands: true,
  negative: "minus",
  symbol: "$",
  datePattern: "mdy",
  timePattern: "h12"
};
function tagSafe(s) {
  return s.replace(/[:"|;<>]/g, "").trim();
}
function fmtToTag(spec) {
  switch (spec.kind) {
    case "number":
      return `n:${spec.decimals}:${spec.thousands ? 1 : 0}:${spec.negative}${spec.unit ? ":" + tagSafe(spec.unit) : ""}`;
    case "scientific":
      return `e:${spec.decimals}${spec.unit ? ":" + tagSafe(spec.unit) : ""}`;
    case "elapsed":
      return `el:${spec.elapsedBase ?? "h"}`;
    case "custom":
      return `x:${encodeURIComponent(spec.pattern ?? "0")}${spec.unit ? ":" + tagSafe(spec.unit) : ""}`;
    case "currency":
      return `c:${spec.symbol.replace(/[:"]/g, "")}:${spec.decimals}:${spec.negative}`;
    case "percent":
      return `p:${spec.decimals}`;
    case "date":
      return `d:${spec.datePattern}`;
    case "time":
      return `t:${spec.timePattern}`;
  }
}
function fmtFromTag(tag) {
  const parts = tag.split(":");
  const dec = (s) => {
    const n = parseInt(s ?? "", 10);
    return Number.isFinite(n) && n >= 0 && n <= 6 ? n : 2;
  };
  const neg = (s) => NEG_STYLES.includes(s) ? s : "minus";
  switch (parts[0]) {
    case "n": {
      const spec = { ...FMT_DEFAULTS, kind: "number", decimals: dec(parts[1]), thousands: parts[2] !== "0", negative: neg(parts[3]) };
      if (parts[4]) spec.unit = parts[4];
      return spec;
    }
    case "e": {
      const spec = { ...FMT_DEFAULTS, kind: "scientific", decimals: dec(parts[1]) };
      if (parts[2]) spec.unit = parts[2];
      return spec;
    }
    case "el":
      return { ...FMT_DEFAULTS, kind: "elapsed", elapsedBase: parts[1] === "s" || parts[1] === "m" ? parts[1] : "h" };
    case "x": {
      let pattern = "0";
      try {
        pattern = decodeURIComponent(parts[1] ?? "0") || "0";
      } catch {
        pattern = "0";
      }
      const spec = { ...FMT_DEFAULTS, kind: "custom", pattern };
      if (parts[2]) spec.unit = parts[2];
      return spec;
    }
    case "c":
      return { ...FMT_DEFAULTS, kind: "currency", symbol: parts[1] || "$", decimals: dec(parts[2]), negative: neg(parts[3]) };
    case "p":
      return { ...FMT_DEFAULTS, kind: "percent", decimals: dec(parts[1]) };
    case "d":
      return DATE_PATTERNS.includes(parts[1]) ? { ...FMT_DEFAULTS, kind: "date", datePattern: parts[1] } : null;
    case "t":
      return TIME_PATTERNS.includes(parts[1]) ? { ...FMT_DEFAULTS, kind: "time", timePattern: parts[1] } : null;
  }
  return null;
}
function planStickyFormat(lines, target, tag, axis) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  let anchorLine = ln2;
  if (axis === "column") {
    anchorLine = start;
  } else if (delimIdx >= 0 && ln2 < delimIdx) {
    return null;
  }
  const r = parseRow(lines[anchorLine]);
  if (!r || r.isDelim) return null;
  let changed = false;
  if (axis === "row") {
    const want0 = tag ? `row:${tag}` : null;
    for (let c = 0; c < r.cellCount; c++) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      const cur = parsed.fmt ?? null;
      const want = c === 0 ? want0 : cur?.startsWith("row:") ? null : cur;
      if (cur === want) continue;
      r.pieces[c + 1] = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, want, parsed.hl, parsed)} `;
      changed = true;
    }
  } else {
    const col = Math.min(target.col, r.cellCount - 1);
    const parsed = parseCellContent(r.pieces[col + 1]);
    if ((parsed.fmt ?? null) !== tag) {
      r.pieces[col + 1] = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, tag, parsed.hl, parsed)} `;
      changed = true;
    }
  }
  const edits = changed ? [{ line: anchorLine, text: r.prefix + r.pieces.join("|") }] : [];
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function applyStickyFormats(lines, skip) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (!parseRow(lines[i])) {
      i++;
      continue;
    }
    let end = i;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    const colSpecs = /* @__PURE__ */ new Map();
    const hr = parseRow(lines[i]);
    if (hr && !hr.isDelim) {
      for (let c = 0; c < hr.cellCount; c++) {
        const f = parseCellContent(hr.pieces[c + 1]).fmt;
        const spec = f && !f.startsWith("row:") ? fmtFromTag(f) : null;
        if (spec) colSpecs.set(c, spec);
      }
    }
    let delimSeen = false;
    for (let li = i; li <= end; li++) {
      const r = parseRow(lines[li]);
      if (!r) continue;
      if (r.isDelim) {
        delimSeen = true;
        continue;
      }
      if (!delimSeen) continue;
      let rowSpec = null;
      for (let c = 0; c < r.cellCount && !rowSpec; c++) {
        const f = parseCellContent(r.pieces[c + 1]).fmt;
        if (f?.startsWith("row:")) rowSpec = fmtFromTag(f.slice(4));
      }
      let changed = false;
      for (let c = 0; c < r.cellCount; c++) {
        if (skip && skip.line === li && skip.col === c) continue;
        const own = parseCellContent(r.pieces[c + 1]).fmt;
        const ownSpec = own && !own.startsWith("row:") ? fmtFromTag(own) : null;
        const spec = ownSpec ?? rowSpec ?? colSpecs.get(c);
        if (!spec) continue;
        const next = formatPiece(r.pieces[c + 1], spec);
        if (next != null && next !== r.pieces[c + 1]) {
          r.pieces[c + 1] = next;
          changed = true;
        }
      }
      if (changed) out.push({ line: li, text: r.prefix + r.pieces.join("|") });
    }
    i = end + 1;
  }
  return out;
}
var WEIGHT_MARK = {
  thin: "",
  thick: "",
  double: "=",
  dashed: "~",
  dotted: "."
};
var MARK_WEIGHT = { "=": "double", "~": "dashed", ".": "dotted" };
var BORDER_COLORS = ["red", "orange", "yellow", "green", "blue", "purple", "grey"];
function splitBorders(s) {
  if (!s) return { edges: "", color: null };
  const at = s.indexOf("#");
  if (at < 0) return { edges: s, color: null };
  const name = s.slice(at + 1);
  return {
    edges: s.slice(0, at),
    color: BORDER_COLORS.includes(name) ? name : null
  };
}
var EDGE_CHARS = { top: "t", bottom: "b", left: "l", right: "r" };
var STACKED = {
  thickbottom: { bottom: "thick" },
  doublebottom: { bottom: "double" },
  topbottom: { top: "thin", bottom: "thin" },
  topthickbottom: { top: "thin", bottom: "thick" },
  topdoublebottom: { top: "thin", bottom: "double" }
};
function mergeBorders(existing, add, color) {
  const prev = splitBorders(existing);
  const state = /* @__PURE__ */ new Map();
  const s = prev.edges;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const marked = MARK_WEIGHT[ch];
    if (marked) {
      const next = s[i + 1]?.toLowerCase();
      if (next && "tblr".includes(next)) {
        state.set(next, marked);
        i++;
      }
      continue;
    }
    const lower = ch.toLowerCase();
    if ("tblr".includes(lower)) state.set(lower, ch === lower ? "thin" : "thick");
  }
  for (const a of add) state.set(EDGE_CHARS[a.edge], a.weight);
  let out = "";
  for (const c of ["t", "b", "l", "r"]) {
    const w = state.get(c);
    if (!w) continue;
    out += w === "thick" ? c.toUpperCase() : WEIGHT_MARK[w] + c;
  }
  if (!out) return null;
  const keep = color === void 0 ? prev.color : color;
  return keep ? `${out}#${keep}` : out;
}
function planBorders(lines, target, action, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end } = tableBounds(lines, ln2);
  const rowsAll = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) rowsAll.push(i);
  }
  const anchor = parseRow(lines[ln2]);
  if (!anchor || anchor.isDelim) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const rows = scope === "column" || scope === "table" ? rowsAll : [ln2];
  const edits = [];
  for (const li of rows) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : col < r.cellCount ? [col] : [];
    if (!cols.length) continue;
    let changed = false;
    for (const c of cols) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      const firstRow = li === rows[0];
      const lastRow = li === rows[rows.length - 1];
      const firstCol = c === cols[0];
      const lastCol = c === cols[cols.length - 1];
      let nb;
      if (action === "none") nb = null;
      else if (action === "all") nb = "tblr";
      else if (action === "outside" || action === "thickoutside") {
        const weight = action === "thickoutside" ? "thick" : "thin";
        const adds = [];
        if (firstRow) adds.push({ edge: "top", weight });
        if (lastRow) adds.push({ edge: "bottom", weight });
        if (firstCol) adds.push({ edge: "left", weight });
        if (lastCol) adds.push({ edge: "right", weight });
        nb = adds.length ? mergeBorders(parsed.borders, adds) : parsed.borders;
      } else if (STACKED[action]) {
        const spec = STACKED[action];
        const adds = [];
        if (spec.top && firstRow) adds.push({ edge: "top", weight: spec.top });
        if (spec.bottom && lastRow) adds.push({ edge: "bottom", weight: spec.bottom });
        nb = adds.length ? mergeBorders(parsed.borders, adds) : parsed.borders;
      } else {
        const onSide = action === "top" ? firstRow : action === "bottom" ? lastRow : action === "left" ? firstCol : lastCol;
        nb = onSide ? mergeBorders(parsed.borders, [{ edge: action, weight: "thin" }]) : parsed.borders;
      }
      const next = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, nb, parsed.fmt, parsed.hl, parsed)} `;
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, col) };
}
function planDrawBorders(lines, strokes, pen) {
  if (!strokes.length) return null;
  const byLine = /* @__PURE__ */ new Map();
  for (const s of strokes) {
    const list2 = byLine.get(s.line) ?? [];
    list2.push(s);
    byLine.set(s.line, list2);
  }
  const edits = [];
  for (const [li, hits] of byLine) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    let changed = false;
    for (const hit of hits) {
      const c = hit.col;
      if (c < 0 || c >= r.cellCount) continue;
      const parsed = parseCellContent(r.pieces[c + 1]);
      let nb;
      if (pen.tool === "erase") nb = null;
      else if (pen.tool === "grid") {
        nb = mergeBorders(
          parsed.borders,
          ["top", "bottom", "left", "right"].map((edge) => ({ edge, weight: pen.weight })),
          pen.color
        );
      } else {
        if (!hit.edge) continue;
        nb = mergeBorders(parsed.borders, [{ edge: hit.edge, weight: pen.weight }], pen.color);
      }
      const next = ` ${buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, nb, parsed.fmt, parsed.hl, parsed)} `;
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  if (!edits.length) return null;
  const first = strokes[0];
  return { edits, cursorLine: first.line, cursorCh: 0 };
}
var boundsMemo = null;
function withBoundsMemo(lines, fn) {
  const prev = boundsMemo;
  boundsMemo = { lines, map: /* @__PURE__ */ new Map() };
  try {
    return fn();
  } finally {
    boundsMemo = prev;
  }
}
function tableBounds(lines, ln2) {
  if (boundsMemo && boundsMemo.lines === lines) {
    const hit = boundsMemo.map.get(ln2);
    if (hit) return hit;
    const res = tableBoundsRaw(lines, ln2);
    if (res.start <= res.end && parseRow(lines[ln2])) for (let i = res.start; i <= res.end; i++) boundsMemo.map.set(i, res);
    return res;
  }
  return tableBoundsRaw(lines, ln2);
}
function tableBoundsRaw(lines, ln2) {
  let start = ln2;
  let end = ln2;
  while (start > 0 && parseRow(lines[start - 1])) start--;
  while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
  let delimIdx = -1;
  for (let i = start; i <= end; i++) {
    if (parseRow(lines[i])?.isDelim) {
      delimIdx = i;
      break;
    }
  }
  return { start, end, delimIdx };
}
function emptyRow(prefix, cellCount) {
  return prefix + "|" + Array(cellCount).fill("   ").join("|") + "|";
}
function planInsertRow(lines, target, where) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  let at = where === "above" ? ln2 : ln2 + 1;
  if (delimIdx >= 0 && at <= delimIdx) at = delimIdx + 1;
  const text = emptyRow(r.prefix, r.cellCount);
  const edits = withRefShift(lines, [{ line: at, text, kind: "insert" }], { start, end }, {
    axis: "row",
    kind: "insert",
    at: gridRowOfLine(lines, start, at)
  });
  return { edits, cursorLine: at, cursorCh: cursorForCol(text, Math.min(target.col, r.cellCount - 1)) };
}
function planTotalsRow(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0 || delimIdx >= end) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  const none = { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col), added: 0 };
  const numeric = Array.from({ length: hr.cellCount }, () => false);
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    for (let c = 0; c < Math.min(r.cellCount, hr.cellCount); c++) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      if (parsed.calc?.dir === "column") return none;
      if (!parsed.calc && parseNumeric(parsed.inner)) numeric[c] = true;
    }
  }
  let bodyRows = 0;
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) bodyRows++;
  }
  const filtering = Array.from({ length: hr.cellCount }, (_, c) => parseCellContent(hr.pieces[c + 1]).flt).some(Boolean);
  const pieces = [""];
  let added = 0;
  for (let c = 0; c < hr.cellCount; c++) {
    if (c === 0) pieces.push(" Total ");
    else if (numeric[c]) {
      const letter = colLetterOf(c);
      pieces.push(
        filtering ? ` ${buildCellContent("0", null, null, null, `=SUBTOTAL(9,${letter}2:${letter}${bodyRows + 1})`)} ` : ` ${buildCellContent("0", null, null, { fn: "sum", dir: "column" })} `
      );
      added++;
    } else pieces.push("   ");
  }
  pieces.push("");
  if (!added) return none;
  return {
    edits: [{ line: end + 1, text: hr.prefix + pieces.join("|"), kind: "insert" }],
    cursorLine: end + 1,
    cursorCh: 2,
    added
  };
}
function planDeleteRow(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx >= 0 && ln2 < delimIdx) return { edits: [], cursorLine: ln2, cursorCh: 0 };
  const edits = withRefShift(lines, [{ line: ln2, text: "", kind: "delete" }], { start, end }, {
    axis: "row",
    kind: "delete",
    at: gridRowOfLine(lines, start, ln2)
  });
  return { edits, cursorLine: Math.max(0, ln2 - 1), cursorCh: 2 };
}
function planDuplicateRow(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return null;
  const { start, end } = tableBounds(lines, ln2);
  const copy = shiftRowFormulas(lines[ln2], { axis: "row", kind: "offset", delta: 1 });
  const edits = withRefShift(lines, [{ line: ln2 + 1, text: copy, kind: "insert" }], { start, end }, {
    axis: "row",
    kind: "insert",
    at: gridRowOfLine(lines, start, ln2 + 1)
  });
  return {
    edits,
    cursorLine: ln2 + 1,
    cursorCh: cursorForCol(copy, Math.min(target.col, r.cellCount - 1))
  };
}
function planInsertColumn(lines, target, where) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const to = where === "left" ? col : col + 1;
  const { start, end } = tableBounds(lines, ln2);
  const edits = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r) continue;
    const at = Math.min(to, r.cellCount);
    r.pieces.splice(at + 1, 0, r.isDelim ? " --- " : "   ");
    edits.push({ line: i, text: r.prefix + r.pieces.join("|") });
  }
  const shifted = withRefShift(lines, edits, { start, end }, { axis: "col", kind: "insert", at: to });
  const lnText = shifted.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits: shifted, cursorLine: ln2, cursorCh: cursorForCol(lnText, to) };
}
function planDeleteColumn(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor || anchor.cellCount < 2) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, end } = tableBounds(lines, ln2);
  const edits = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || col >= r.cellCount) continue;
    r.pieces.splice(col + 1, 1);
    edits.push({ line: i, text: r.prefix + r.pieces.join("|") });
  }
  const shifted = withRefShift(lines, edits, { start, end }, { axis: "col", kind: "delete", at: col });
  const lnText = shifted.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits: shifted, cursorLine: ln2, cursorCh: cursorForCol(lnText, Math.max(0, col - 1)) };
}
function planClearContents(lines, target, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    const { start, end } = tableBounds(lines, ln2);
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      const rebuilt = buildCellContent("", parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed);
      const next = rebuilt ? ` ${rebuilt} ` : "   ";
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function parseDelimited(text) {
  const rows = text.replace(/\r\n?/g, "\n").split("\n").filter((l) => l.trim().length);
  if (!rows.length) return [];
  const delim = rows[0].includes("	") ? "	" : ",";
  return rows.map((line) => {
    const out = [];
    let cur = "";
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQ) {
        if (ch === '"') {
          if (line[i + 1] === '"') {
            cur += '"';
            i++;
          } else inQ = false;
        } else cur += ch;
      } else if (ch === '"' && cur === "") inQ = true;
      else if (ch === delim) {
        out.push(cur.trim());
        cur = "";
      } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  });
}
function csvCell(v) {
  return v.replace(/\|/g, "\\|");
}
function tableFromRows(rows) {
  const width = Math.max(...rows.map((r) => r.length), 1);
  const pad = (r) => "| " + Array.from({ length: width }, (_, i) => csvCell(r[i] ?? "")).join(" | ") + " |";
  const out = [pad(rows[0] ?? []), "|" + Array(width).fill(" --- ").join("|") + "|"];
  for (const r of rows.slice(1)) out.push(pad(r));
  return out;
}
function planImportRows(lines, target, rows, mode) {
  if (!rows.length) return null;
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const { start, end } = tableBounds(lines, ln2);
  const edits = [];
  if (mode === "append") {
    const width = anchor.cellCount;
    for (const r of rows) {
      const text = "| " + Array.from({ length: width }, (_, i) => csvCell(r[i] ?? "")).join(" | ") + " |";
      edits.push({ line: end + 1, text, kind: "insert" });
    }
    return { edits, cursorLine: end + 1, cursorCh: 2, imported: rows.length };
  }
  const fresh = tableFromRows(rows);
  const oldCount = end - start + 1;
  const common = Math.min(oldCount, fresh.length);
  for (let i = 0; i < common; i++) {
    if (fresh[i] !== lines[start + i]) edits.push({ line: start + i, text: fresh[i] });
  }
  for (let i = common; i < fresh.length; i++) edits.push({ line: end + 1, text: fresh[i], kind: "insert" });
  for (let i = start + common; i <= end; i++) edits.push({ line: i, text: "", kind: "delete" });
  return { edits, cursorLine: start, cursorCh: 2, imported: rows.length - 1 };
}
function tableGrid(lines, ln2) {
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0) return null;
  const rows = [];
  const lineNos = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    rows.push(Array.from({ length: r.cellCount }, (_, c) => parseCellContent(r.pieces[c + 1]).inner));
    lineNos.push(i);
  }
  return { rows, lineNos };
}
function gridRowOf(g, line) {
  return g.lineNos.indexOf(line);
}
function edgeInDirection(grid, r, c, dr, dc) {
  const rows = grid.length;
  if (!rows) return { r, c };
  const cols = grid[0]?.length ?? 0;
  const inside = (y2, x2) => y2 >= 0 && y2 < rows && x2 >= 0 && x2 < cols;
  const filled = (y2, x2) => inside(y2, x2) && (grid[y2]?.[x2] ?? "").trim() !== "";
  if (!inside(r + dr, c + dc)) return { r, c };
  let y = r + dr;
  let x = c + dc;
  if (!filled(y, x)) {
    while (inside(y + dr, x + dc) && !filled(y, x)) {
      y += dr;
      x += dc;
    }
    return { r: y, c: x };
  }
  while (filled(y + dr, x + dc)) {
    y += dr;
    x += dc;
  }
  return { r: y, c: x };
}
function blockTargets(start, b) {
  const out = [];
  const c1 = Math.min(b.c1, b.c2);
  const c2 = Math.max(b.c1, b.c2);
  for (let r = Math.min(b.r1, b.r2); r <= Math.max(b.r1, b.r2); r++) {
    const line = start + (r === 0 ? 0 : r + 1);
    for (let c = c1; c <= c2; c++) out.push({ line, col: c, expect: null });
  }
  return out;
}
function colIndexOf(letters) {
  let n = 0;
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}
function colLetterOf(n) {
  let s = "";
  do {
    s = String.fromCharCode(65 + n % 26) + s;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return s;
}
var RE_RANGE = /^(\$?)([A-Za-z]{1,2})(\$?)(\d+):(\$?)([A-Za-z]{1,2})(\$?)(\d+)/;
var RE_COLRANGE = /^(\$?)([A-Za-z]{1,2}):(\$?)([A-Za-z]{1,2})(?!\$?\d)/;
var RE_ROWRANGE = /^(\$?)(\d+):(\$?)(\d+)(?![\d.])/;
var RE_REF = /^(\$?)([A-Za-z]{1,2})(\$?)(\d+)/;
var FN_NAMES = (
  // Longest first where one name starts another: this alternation is tried in
  // order, so SUMIF ahead of SUMIFS would match the first six letters and
  // leave a stray S behind. Same for COUNTIFS, AVERAGEIFS and IFS.
  "SPARKLINE|SUBTOTAL|SUMPRODUCT|SUMIFS|SUMIF|SUM|COUNTBLANK|COUNTIFS|COUNTIF|COUNTA|COUNT|AVERAGEIFS|AVERAGEIF|AVERAGE|AVG|MEDIAN|PRODUCT|POWER|SQRT|STDEV|INT|MOD|ROUNDUP|ROUNDDOWN|ROUND|MINUTE|MIN|MAX|IFERROR|IFS|IF|AND|OR|NOT|ABS|LEN|LEFT|RIGHT|MID|TRIM|UPPER|LOWER|CONCAT|SWITCH|XLOOKUP|VLOOKUP|HLOOKUP|MATCH|INDEX|YEAR|MONTH|NETWORKDAYS|WORKDAY|WEEKDAY|EOMONTH|EDATE|DAYS|DAY|DATE|TODAY|NOW|HOUR|SECOND|TEXTJOIN|SUBSTITUTE|FIND|SEARCH|VALUE|REPT|PROPER|ATAN2|ATAN|ASIN|ACOS|SIN|COS|TAN|PI|RADIANS|DEGREES|EXP|LN|LOG10|LOG|SIGN|CEILING|FLOOR|MAXIFS|MINIFS|LARGE|SMALL|RANK|STDEVP|VARP|VAR|TRUE|FALSE"
);
var RE_FN = new RegExp(`^(${FN_NAMES})\\s*\\(`, "i");
var FORMULA_FUNCTIONS = FN_NAMES.split("|").sort();
function completionsAt(text, caret, limit = 8) {
  if (!text.startsWith("=")) return [];
  const word = /([A-Za-z]+)$/.exec(text.slice(0, caret))?.[1];
  if (!word) return [];
  const upper = word.toUpperCase();
  const hits = FORMULA_FUNCTIONS.filter((f) => f.startsWith(upper));
  if (hits.length === 1 && hits[0] === upper) return [];
  return hits.slice(0, limit);
}
function applyCompletion(text, caret, name) {
  const word = /([A-Za-z]+)$/.exec(text.slice(0, caret))?.[1] ?? "";
  const head = text.slice(0, caret - word.length);
  return { text: `${head}${name}(${text.slice(caret)}`, caret: head.length + name.length + 1 };
}
function refInsertAllowed(text, caret) {
  if (!text.startsWith("=")) return false;
  return /[=+\-*/^&(,:<>%]\s*$/.test(text.slice(0, caret));
}
var REF_DEAD = "#REF!";
var ERR_VALUE = "#VALUE!";
var ERR_NAME = "#NAME?";
var ERR_DIV0 = "#DIV/0!";
var ERR_NA = "#N/A";
var ERR_NUM = "#NUM!";
var ERR_CIRC = "#CIRC!";
function formulaErrorText(e) {
  const msg = e instanceof Error ? e.message : "";
  return msg.startsWith("#") ? msg : "#ERR";
}
function moveCoord(v, op, anchored) {
  switch (op.kind) {
    case "insert":
      return v >= op.at ? v + 1 : v;
    case "delete":
      return v === op.at ? null : v > op.at ? v - 1 : v;
    case "offset":
      return anchored ? v : v + op.delta;
    case "permute":
      return op.map[v] ?? v;
  }
}
function moveSpan(a, b, anchorA, anchorB, op) {
  if (op.kind === "delete") {
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const nlo = lo > op.at ? lo - 1 : lo;
    const nhi = hi >= op.at ? hi - 1 : hi;
    return nhi < nlo ? null : [nlo, nhi];
  }
  const na = moveCoord(a, op, anchorA);
  const nb = moveCoord(b, op, anchorB);
  if (na == null || nb == null) return null;
  return na <= nb ? [na, nb] : [nb, na];
}
function shiftFormulaRefs(src, op, sheet = null) {
  const cell = (ca, c, ra, r) => `${ca}${colLetterOf(c)}${ra}${r + 1}`;
  let out = "";
  let i = 0;
  let qualified = null;
  let pass = sheet == null;
  while (i < src.length) {
    const ch = src[i];
    if (qualified === null) {
      const sh = RE_SHEET.exec(src.slice(i));
      if (sh && !/^[A-Za-z]{1,3}\d+$/.test(sh[2])) {
        qualified = sheetKey(sh[1]?.trim() || null, sh[2]);
        pass = sheet != null && qualified === sheet;
        out += sh[0];
        i += sh[0].length;
        continue;
      }
    }
    const moves = pass;
    const endQualified = () => {
      qualified = null;
      pass = sheet == null;
    };
    if (ch === "'" || ch === '"') {
      const close = src.indexOf(ch, i + 1);
      if (close < 0) {
        out += src.slice(i);
        break;
      }
      out += src.slice(i, close + 1);
      i = close + 1;
      continue;
    }
    if (src.startsWith(REF_DEAD, i)) {
      out += REF_DEAD;
      i += REF_DEAD.length;
      continue;
    }
    const rest = src.slice(i);
    if (!moves) {
      const any = RE_RANGE.exec(rest) ?? RE_COLRANGE.exec(rest) ?? RE_ROWRANGE.exec(rest) ?? RE_REF.exec(rest);
      if (any) {
        out += any[0];
        i += any[0].length;
        endQualified();
        continue;
      }
      if (qualified !== null) endQualified();
      out += ch;
      i++;
      continue;
    }
    if (qualified !== null) {
      const any = RE_RANGE.exec(rest) ?? RE_COLRANGE.exec(rest) ?? RE_ROWRANGE.exec(rest) ?? RE_REF.exec(rest);
      if (any) {
        out += shiftFormulaRefs(any[0], op);
        i += any[0].length;
        endQualified();
        continue;
      }
      endQualified();
    }
    const range = RE_RANGE.exec(rest);
    if (range) {
      const [, ac1, l1, ar1, d1, ac2, l2, ar2, d2] = range;
      const c1 = colIndexOf(l1);
      const c2 = colIndexOf(l2);
      const r1 = +d1 - 1;
      const r2 = +d2 - 1;
      const span = op.axis === "row" ? moveSpan(r1, r2, !!ar1, !!ar2, op) : moveSpan(c1, c2, !!ac1, !!ac2, op);
      out += span == null ? REF_DEAD : op.axis === "row" ? `${cell(ac1, c1, ar1, span[0])}:${cell(ac2, c2, ar2, span[1])}` : `${cell(ac1, span[0], ar1, r1)}:${cell(ac2, span[1], ar2, r2)}`;
      i += range[0].length;
      continue;
    }
    const colRange = RE_COLRANGE.exec(rest);
    if (colRange) {
      const [, a1, l1, a2, l2] = colRange;
      if (op.axis === "col") {
        const span = moveSpan(colIndexOf(l1), colIndexOf(l2), !!a1, !!a2, op);
        out += span == null ? REF_DEAD : `${a1}${colLetterOf(span[0])}:${a2}${colLetterOf(span[1])}`;
      } else {
        out += colRange[0];
      }
      i += colRange[0].length;
      continue;
    }
    const rowRange = RE_ROWRANGE.exec(rest);
    if (rowRange) {
      const [, a1, d1, a2, d2] = rowRange;
      if (op.axis === "row") {
        const span = moveSpan(+d1 - 1, +d2 - 1, !!a1, !!a2, op);
        out += span == null ? REF_DEAD : `${a1}${span[0] + 1}:${a2}${span[1] + 1}`;
      } else {
        out += rowRange[0];
      }
      i += rowRange[0].length;
      continue;
    }
    const ref = RE_REF.exec(rest);
    if (ref) {
      const [, ac, letters, ar, digits] = ref;
      const c = colIndexOf(letters);
      const r = +digits - 1;
      if (op.axis === "row") {
        const nr = moveCoord(r, op, !!ar);
        out += nr == null ? REF_DEAD : cell(ac, c, ar, nr);
      } else {
        const nc = moveCoord(c, op, !!ac);
        out += nc == null ? REF_DEAD : cell(ac, nc, ar, r);
      }
      i += ref[0].length;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}
function shiftRowFormulas(text, op, sheet = null) {
  const r = parseRow(text);
  if (!r || r.isDelim) return text;
  let changed = false;
  for (let c = 0; c < r.cellCount; c++) {
    const p = parseCellContent(r.pieces[c + 1]);
    const src = p.formula ?? (looksLikeFormula(p.inner) ? p.inner : null);
    if (!src) continue;
    const next = shiftFormulaRefs(src, op, sheet);
    if (next === src) continue;
    r.pieces[c + 1] = p.formula ? ` ${buildCellContent(p.inner, p.bg, p.fg, null, next, p.borders, p.fmt, p.hl, p)} ` : ` ${buildCellContent(next, p.bg, p.fg, p.calc, null, p.borders, p.fmt, p.hl, p)} `;
    changed = true;
  }
  return changed ? r.prefix + r.pieces.join("|") : text;
}
function withRefShift(lines, edits, bounds, op) {
  const out = edits.map((e) => e.kind ? e : { ...e, text: shiftRowFormulas(e.text, op) });
  const covered = new Set(out.filter((e) => e.kind !== "insert").map((e) => e.line));
  for (let i = bounds.start; i <= bounds.end; i++) {
    if (covered.has(i) || i >= lines.length) continue;
    const next = shiftRowFormulas(lines[i], op);
    if (next !== lines[i]) out.push({ line: i, text: next });
  }
  const id = tableIdAt(lines, bounds.start);
  if (id) {
    const key = sheetKey(null, id);
    for (let i = 0; i < lines.length; i++) {
      if (i >= bounds.start && i <= bounds.end) continue;
      if (!lines[i].includes(id + "!")) continue;
      const next = shiftRowFormulas(lines[i], op, key);
      if (next !== lines[i]) out.push({ line: i, text: next });
    }
  }
  return out.sort((a, b) => a.line - b.line || (a.kind === "insert" ? -1 : b.kind === "insert" ? 1 : 0));
}
function gridRowOfLine(lines, start, line) {
  let n = 0;
  for (let i = start; i < line; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) n++;
  }
  return n;
}
function calcToFormula(calc, col, row) {
  const fn = calc.fn.toUpperCase();
  if (calc.dir === "column") {
    const L = colLetterOf(col);
    return `=${fn}(${L}:${L})`;
  }
  return `=${fn}(${row}:${row})`;
}
var RE_SHEET = /^(?:\[([^\]\n|]{1,200})\])?([A-Za-z_\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff][A-Za-z0-9_\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]{0,39})!/;
function sheetKey(note, id) {
  return `${note ?? ""}${id}`;
}
function parseSheetKey(key) {
  const i = key.indexOf("");
  return { note: key.slice(0, i) || null, id: key.slice(i + 1) };
}
function tokenizeFormula(src) {
  const out = [];
  let i = 0;
  let sheet;
  const push = (tok) => {
    if (sheet !== void 0) {
      if (tok.t !== "ref" && tok.t !== "range" && tok.t !== "colrange" && tok.t !== "rowrange") throw new Error(REF_DEAD);
      tok.sh = sheet;
      sheet = void 0;
    }
    out.push(tok);
  };
  while (i < src.length) {
    if (sheet === void 0) {
      const sh = RE_SHEET.exec(src.slice(i));
      if (sh && !/^[A-Za-z]{1,3}\d+$/.test(sh[2])) {
        sheet = sheetKey(sh[1]?.trim() || null, sh[2]);
        i += sh[0].length;
        continue;
      }
    }
    const ch = src[i];
    if (ch === " ") {
      i++;
      continue;
    }
    const two = src.slice(i, i + 2);
    if (two === ">=" || two === "<=" || two === "<>") {
      out.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    if ("+-*/><=^&%".includes(ch)) {
      out.push({ t: "op", v: ch });
      i++;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const close = src.indexOf(ch, i + 1);
      if (close < 0) throw new Error(ERR_NAME);
      out.push({ t: "str", v: src.slice(i + 1, close) });
      i = close + 1;
      continue;
    }
    if (ch === "(") {
      out.push({ t: "lp" });
      i++;
      continue;
    }
    if (ch === ")") {
      out.push({ t: "rp" });
      i++;
      continue;
    }
    if (ch === ",") {
      out.push({ t: "comma" });
      i++;
      continue;
    }
    const rr = RE_ROWRANGE.exec(src.slice(i));
    if (rr) {
      push({ t: "rowrange", r1: +rr[2] - 1, r2: +rr[4] - 1 });
      i += rr[0].length;
      continue;
    }
    if (sheet !== void 0 && !/[$A-Za-z\d]/.test(ch)) throw new Error(REF_DEAD);
    if (/\d/.test(ch)) {
      const m = /^\d+(\.\d+)?(?:[eE][+-]?\d+(?![A-Za-z]))?/.exec(src.slice(i));
      out.push({ t: "num", v: parseFloat(m[0]) });
      i += m[0].length;
      continue;
    }
    const fn = RE_FN.exec(src.slice(i));
    if (fn) {
      out.push({ t: "fn", v: fn[1].toUpperCase() === "AVERAGE" ? "AVG" : fn[1].toUpperCase() });
      out.push({ t: "lp" });
      i += fn[0].length;
      continue;
    }
    const range = RE_RANGE.exec(src.slice(i));
    if (range) {
      push({
        t: "range",
        c1: colIndexOf(range[2]),
        r1: +range[4] - 1,
        c2: colIndexOf(range[6]),
        r2: +range[8] - 1
      });
      i += range[0].length;
      continue;
    }
    const cr = RE_COLRANGE.exec(src.slice(i));
    if (cr) {
      push({ t: "colrange", c1: colIndexOf(cr[2]), c2: colIndexOf(cr[4]) });
      i += cr[0].length;
      continue;
    }
    const ref = RE_REF.exec(src.slice(i));
    if (ref) {
      push({ t: "ref", col: colIndexOf(ref[2]), row: +ref[4] - 1 });
      i += ref[0].length;
      continue;
    }
    if (src.startsWith(REF_DEAD, i)) {
      out.push({ t: "err", v: REF_DEAD });
      i += REF_DEAD.length;
      continue;
    }
    const name = /^[A-Za-z_][A-Za-z0-9_.]*/.exec(src.slice(i));
    if (name) {
      out.push({ t: "err", v: ERR_NAME });
      i += name[0].length;
      continue;
    }
    throw new Error(ERR_NAME);
  }
  if (sheet !== void 0) throw new Error(REF_DEAD);
  return out;
}
function cellTextParts(inner) {
  const MARKS = ["***", "**", "__", "~~", "==", "*", "_", "`"];
  let lead = "";
  let trail = "";
  let s = inner;
  for (; ; ) {
    const open = /^<[a-zA-Z][^>]*>/.exec(s);
    if (open) {
      lead += open[0];
      s = s.slice(open[0].length);
      continue;
    }
    const mark = MARKS.find((k) => s.length > k.length * 2 && s.startsWith(k) && s.endsWith(k));
    if (mark) {
      lead += mark;
      trail = mark + trail;
      s = s.slice(mark.length, s.length - mark.length);
      continue;
    }
    const close = /<\/[a-zA-Z][^>]*>$/.exec(s);
    if (close) {
      trail = close[0] + trail;
      s = s.slice(0, s.length - close[0].length);
      continue;
    }
    break;
  }
  return { lead, text: s, trail };
}
function plainCellText(raw) {
  return raw.replace(/[*~_`]/g, "").trim();
}
function matchCriteria(raw, crit) {
  const text = plainCellText(raw);
  if (typeof crit === "number") {
    const n = parseNumeric(text);
    return !!n && n.value === crit;
  }
  const m = crit.match(/^(>=|<=|<>|>|<|=)?\s*([\s\S]*)$/);
  const op = m[1] ?? "=";
  const rhsRaw = m[2].trim();
  const lhsN = parseNumeric(text);
  const rhsN = parseNumeric(rhsRaw);
  if (lhsN && rhsN) {
    const a2 = lhsN.value;
    const b3 = rhsN.value;
    if (op === ">") return a2 > b3;
    if (op === "<") return a2 < b3;
    if (op === ">=") return a2 >= b3;
    if (op === "<=") return a2 <= b3;
    if (op === "<>") return a2 !== b3;
    return a2 === b3;
  }
  const a = text.toLowerCase();
  const b = rhsRaw.toLowerCase();
  if (op === ">") return a > b;
  if (op === "<") return a < b;
  if (op === ">=") return a >= b;
  if (op === "<=") return a <= b;
  if (op === "<>") return a !== b;
  return a === b;
}
function evalFormula(src, localRows, selfRow, selfCol, hidden, ctx) {
  const toks = tokenizeFormula(src.replace(/^=/, ""));
  const local = { off: 0, len: localRows.length };
  const segs = /* @__PURE__ */ new Map();
  let rows = localRows;
  for (const tk of toks) {
    if (!("sh" in tk) || !tk.sh || segs.has(tk.sh)) continue;
    const { note, id } = parseSheetKey(tk.sh);
    const hit = ctx?.resolve(note, id) ?? null;
    if (!hit) segs.set(tk.sh, null);
    else if (hit.self) segs.set(tk.sh, local);
    else {
      if (rows === localRows) rows = localRows.slice();
      segs.set(tk.sh, { off: rows.length, len: hit.rows.length });
      rows.push(...hit.rows);
    }
  }
  const segOf = (sh) => {
    if (!sh) return local;
    const sg = segs.get(sh);
    if (!sg) throw new Error(REF_DEAD);
    return sg;
  };
  const nowDate = () => ctx?.now ? ctx.now() : /* @__PURE__ */ new Date();
  let p = 0;
  const peek = () => toks[p];
  const next = () => toks[p++];
  const numAt = (row, col) => {
    const n = parseNumeric(rows[row]?.[col] ?? "");
    return n ? n.value : null;
  };
  const refValue = (row, col, sg = local) => {
    if (sg === local && row === selfRow && col === selfCol) throw new Error(ERR_CIRC);
    if (row < 0 || row >= sg.len) throw new Error(REF_DEAD);
    row += sg.off;
    const n = numAt(row, col);
    if (n != null) return n;
    return plainCellText(rows[row]?.[col] ?? "");
  };
  const rangeCells = (r1, r2, c1, c2, sg = local) => {
    const cells = [];
    for (let r = Math.max(0, Math.min(r1, r2)); r <= Math.min(sg.len - 1, Math.max(r1, r2)); r++) {
      for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        if (sg === local && r === selfRow && c === selfCol) continue;
        cells.push({ r: r + sg.off, c });
      }
    }
    return cells;
  };
  const boxOf = (r1, r2, c1, c2, sg = local) => ({
    r1: Math.max(0, Math.min(r1, r2)) + sg.off,
    r2: Math.min(sg.len - 1, Math.max(r1, r2)) + sg.off,
    c1: Math.min(c1, c2),
    c2: Math.max(c1, c2)
  });
  const rangeArg = (r1, r2, c1, c2, sg = local) => ({
    cells: rangeCells(r1, r2, c1, c2, sg),
    box: boxOf(r1, r2, c1, c2, sg)
  });
  function isRangeEnd() {
    const after = toks[p + 1];
    return !after || after.t === "comma" || after.t === "rp";
  }
  function fnArgs() {
    const args = [];
    if (peek()?.t === "rp") {
      next();
      return args;
    }
    for (; ; ) {
      const t2 = peek();
      if (t2?.t === "range" && isRangeEnd()) {
        next();
        args.push(rangeArg(t2.r1, t2.r2, t2.c1, t2.c2, segOf(t2.sh)));
      } else if (t2?.t === "colrange" && isRangeEnd()) {
        next();
        const sg = segOf(t2.sh);
        args.push(rangeArg(0, sg.len - 1, t2.c1, t2.c2, sg));
      } else if (t2?.t === "rowrange" && isRangeEnd()) {
        next();
        const sg = segOf(t2.sh);
        const width = Math.max(0, ...rows.slice(sg.off, sg.off + sg.len).map((r) => r.length)) - 1;
        args.push(rangeArg(t2.r1, t2.r2, 0, width, sg));
      } else {
        args.push({ v: cmp() });
      }
      const sep = next();
      if (sep?.t === "rp") break;
      if (sep?.t !== "comma") throw new Error(ERR_NAME);
    }
    return args;
  }
  function fnCall(name) {
    const args = fnArgs();
    const nums = (list2 = args, skip) => {
      const out = [];
      for (const a of list2) {
        if ("cells" in a) {
          for (const { r, c } of a.cells) {
            if (skip?.has(r)) continue;
            const v = numAt(r, c);
            if (v != null) out.push(v);
          }
        } else if (typeof a.v === "number") out.push(a.v);
        else throw new Error(ERR_VALUE);
      }
      return out;
    };
    const asNum = (a) => {
      if (!a || "cells" in a || typeof a.v !== "number") throw new Error(ERR_VALUE);
      return a.v;
    };
    const asText = (a) => {
      if (!a || "cells" in a) throw new Error(ERR_VALUE);
      return String(a.v);
    };
    const truthy = (v) => typeof v === "number" ? v !== 0 : v.length > 0;
    const ifsTest = (pairs, len) => {
      if (!pairs.length || pairs.length % 2) throw new Error(ERR_VALUE);
      const tests = [];
      for (let i = 0; i < pairs.length; i += 2) {
        const rng = pairs[i];
        const crit = pairs[i + 1];
        if (!rng || !("cells" in rng) || !crit || "cells" in crit) throw new Error(ERR_VALUE);
        if (rng.cells.length !== len) throw new Error(ERR_VALUE);
        tests.push({ cells: rng.cells, crit: crit.v });
      }
      return (k) => tests.every((t2) => matchCriteria(rows[t2.cells[k].r]?.[t2.cells[k].c] ?? "", t2.crit));
    };
    const cellValue = (r, c) => {
      const raw = rows[r]?.[c] ?? "";
      const n = parseNumeric(plainCellText(raw));
      return n ? n.value : plainCellText(raw);
    };
    const guardSelf = (b) => {
      if (selfRow >= b.r1 && selfRow <= b.r2 && selfCol >= b.c1 && selfCol <= b.c2) {
        throw new Error(ERR_CIRC);
      }
    };
    switch (name) {
      case "SUM":
        return nums().reduce((x, y) => x + y, 0);
      case "AVG": {
        const v = nums();
        if (!v.length) throw new Error(ERR_DIV0);
        return v.reduce((x, y) => x + y, 0) / v.length;
      }
      case "MIN": {
        const v = nums();
        if (!v.length) return 0;
        return Math.min(...v);
      }
      case "MAX": {
        const v = nums();
        if (!v.length) return 0;
        return Math.max(...v);
      }
      case "COUNT":
        return nums().length;
      case "ABS":
        return Math.abs(asNum(args[0]));
      case "ROUND": {
        const v = asNum(args[0]);
        const d = args.length > 1 ? asNum(args[1]) : 0;
        const f = Math.pow(10, Math.round(d));
        return Math.round(v * f) / f;
      }
      case "IF": {
        if (args.length < 2 || "cells" in args[0]) throw new Error(ERR_VALUE);
        const cond = args[0].v;
        const truthy2 = typeof cond === "number" ? cond !== 0 : cond.length > 0;
        const pick = truthy2 ? args[1] : args[2] ?? { v: "" };
        if ("cells" in pick) throw new Error(ERR_VALUE);
        return pick.v;
      }
      case "SUMIFS":
      case "AVERAGEIFS": {
        const target = args[0];
        if (!target || !("cells" in target)) throw new Error(ERR_VALUE);
        const pass = ifsTest(args.slice(1), target.cells.length);
        let total = 0;
        let n = 0;
        for (let k = 0; k < target.cells.length; k++) {
          if (!pass(k)) continue;
          const v = numAt(target.cells[k].r, target.cells[k].c);
          if (v != null) {
            total += v;
            n++;
          }
        }
        if (name === "SUMIFS") return total;
        if (!n) throw new Error(ERR_DIV0);
        return total / n;
      }
      case "COUNTIFS": {
        const first = args[0];
        if (!first || !("cells" in first)) throw new Error(ERR_VALUE);
        const pass = ifsTest(args, first.cells.length);
        let n = 0;
        for (let k = 0; k < first.cells.length; k++) if (pass(k)) n++;
        return n;
      }
      case "SUMIF": {
        const range = args[0];
        const crit = args[1];
        if (!range || !("cells" in range) || !crit || "cells" in crit) {
          throw new Error(ERR_VALUE);
        }
        const sumRange = args[2] && "cells" in args[2] ? args[2].cells : range.cells;
        let total = 0;
        for (let k = 0; k < range.cells.length; k++) {
          const { r, c } = range.cells[k];
          if (!matchCriteria(rows[r]?.[c] ?? "", crit.v)) continue;
          const cell = sumRange[k] ?? range.cells[k];
          const v = numAt(cell.r, cell.c);
          if (v != null) total += v;
        }
        return total;
      }
      case "COUNTIF": {
        const range = args[0];
        const crit = args[1];
        if (!range || !("cells" in range) || !crit || "cells" in crit) {
          throw new Error(ERR_VALUE);
        }
        let n = 0;
        for (const { r, c } of range.cells) if (matchCriteria(rows[r]?.[c] ?? "", crit.v)) n++;
        return n;
      }
      case "AVERAGEIF": {
        const range = args[0];
        const crit = args[1];
        if (!range || !("cells" in range) || !crit || "cells" in crit) {
          throw new Error(ERR_VALUE);
        }
        const avgRange = args[2] && "cells" in args[2] ? args[2].cells : range.cells;
        let total = 0;
        let n = 0;
        for (let k = 0; k < range.cells.length; k++) {
          const { r, c } = range.cells[k];
          if (!matchCriteria(rows[r]?.[c] ?? "", crit.v)) continue;
          const cell = avgRange[k] ?? range.cells[k];
          const v = numAt(cell.r, cell.c);
          if (v != null) {
            total += v;
            n++;
          }
        }
        if (!n) throw new Error(ERR_DIV0);
        return total / n;
      }
      case "MEDIAN": {
        const v = nums().sort((a, b) => a - b);
        if (!v.length) throw new Error(ERR_NUM);
        const mid = Math.floor(v.length / 2);
        return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
      }
      case "PRODUCT": {
        const v = nums();
        if (!v.length) return 0;
        return v.reduce((x, y) => x * y, 1);
      }
      case "STDEV": {
        const v = nums();
        if (v.length < 2) throw new Error(ERR_DIV0);
        const mean = v.reduce((x, y) => x + y, 0) / v.length;
        return Math.sqrt(v.reduce((s, x) => s + (x - mean) ** 2, 0) / (v.length - 1));
      }
      case "SUBTOTAL": {
        const code = Math.round(asNum(args[0]));
        const rest = args.slice(1);
        if (!rest.length) throw new Error(ERR_VALUE);
        const v = nums(rest, hidden);
        switch (code > 100 ? code - 100 : code) {
          case 1: {
            if (!v.length) throw new Error(ERR_DIV0);
            return v.reduce((x, y) => x + y, 0) / v.length;
          }
          case 2:
            return v.length;
          case 3: {
            let n = 0;
            for (const a of rest) {
              if ("cells" in a) {
                for (const { r, c } of a.cells) {
                  if (hidden?.has(r)) continue;
                  if (plainCellText(rows[r]?.[c] ?? "") !== "") n++;
                }
              } else if (a.v !== "") n++;
            }
            return n;
          }
          case 4:
            return v.length ? Math.max(...v) : 0;
          case 5:
            return v.length ? Math.min(...v) : 0;
          case 6:
            return v.reduce((x, y) => x * y, 1);
          case 7: {
            if (v.length < 2) throw new Error(ERR_DIV0);
            const mean = v.reduce((x, y) => x + y, 0) / v.length;
            return Math.sqrt(v.reduce((s, x) => s + (x - mean) ** 2, 0) / (v.length - 1));
          }
          case 9:
            return v.reduce((x, y) => x + y, 0);
          default:
            throw new Error(ERR_VALUE);
        }
      }
      case "SUMPRODUCT": {
        const lists = args.map((a) => {
          if (!("cells" in a)) throw new Error(ERR_VALUE);
          return a.cells.map(({ r, c }) => numAt(r, c) ?? 0);
        });
        if (!lists.length) return 0;
        const n = lists[0].length;
        if (lists.some((l) => l.length !== n)) throw new Error(ERR_VALUE);
        let total = 0;
        for (let k = 0; k < n; k++) total += lists.reduce((x, l) => x * l[k], 1);
        return total;
      }
      case "POWER":
        return Math.pow(asNum(args[0]), asNum(args[1]));
      case "SQRT": {
        const v = asNum(args[0]);
        if (v < 0) throw new Error(ERR_NUM);
        return Math.sqrt(v);
      }
      case "INT":
        return Math.floor(asNum(args[0]));
      case "MOD": {
        const d = asNum(args[1]);
        if (!d) throw new Error(ERR_DIV0);
        const n = asNum(args[0]);
        return n - d * Math.floor(n / d);
      }
      case "ROUNDUP":
      case "ROUNDDOWN": {
        const v = asNum(args[0]);
        const d = args.length > 1 ? asNum(args[1]) : 0;
        const f = Math.pow(10, Math.round(d));
        const away = name === "ROUNDUP" ? Math.ceil : Math.floor;
        return (v < 0 ? -1 : 1) * away(Math.abs(v) * f) / f;
      }
      case "COUNTA":
      case "COUNTBLANK": {
        const wantBlank = name === "COUNTBLANK";
        let n = 0;
        for (const a of args) {
          if ("cells" in a) {
            for (const { r, c } of a.cells) {
              if (plainCellText(rows[r]?.[c] ?? "") === "" === wantBlank) n++;
            }
          } else if (a.v === "" === wantBlank) n++;
        }
        return n;
      }
      case "AND":
      case "OR": {
        const vals = [];
        for (const a of args) {
          if ("cells" in a) for (const { r, c } of a.cells) vals.push(plainCellText(rows[r]?.[c] ?? ""));
          else vals.push(a.v);
        }
        if (!vals.length) throw new Error(ERR_VALUE);
        return (name === "AND" ? vals.every(truthy) : vals.some(truthy)) ? 1 : 0;
      }
      case "NOT": {
        const a = args[0];
        if (!a || "cells" in a) throw new Error(ERR_VALUE);
        return truthy(a.v) ? 0 : 1;
      }
      case "LEN":
        return asText(args[0]).length;
      case "LEFT":
        return asText(args[0]).slice(0, args.length > 1 ? Math.max(0, Math.round(asNum(args[1]))) : 1);
      case "RIGHT": {
        const s = asText(args[0]);
        const n = args.length > 1 ? Math.max(0, Math.round(asNum(args[1]))) : 1;
        return n >= s.length ? s : s.slice(s.length - n);
      }
      case "MID": {
        const s = asText(args[0]);
        const from = Math.round(asNum(args[1]));
        const len = Math.round(asNum(args[2]));
        if (from < 1 || len < 0) throw new Error(ERR_VALUE);
        return s.slice(from - 1, from - 1 + len);
      }
      case "TRIM":
        return asText(args[0]).replace(/\s+/g, " ").trim();
      case "UPPER":
        return asText(args[0]).toUpperCase();
      case "LOWER":
        return asText(args[0]).toLowerCase();
      case "CONCAT": {
        let s = "";
        for (const a of args) {
          if ("cells" in a) for (const { r, c } of a.cells) s += plainCellText(rows[r]?.[c] ?? "");
          else s += String(a.v);
        }
        return s;
      }
      case "SPARKLINE": {
        const rng = args[0];
        if (!rng || !("cells" in rng)) throw new Error(ERR_VALUE);
        guardSelf(rng.box);
        const style = args[1] && !("cells" in args[1]) ? String(args[1].v).toLowerCase() : "bars";
        return sparkline(
          rng.cells.map(({ r, c }) => numAt(r, c)),
          style === "win" ? "win" : "bars"
        );
      }
      case "XLOOKUP": {
        const key = args[0];
        const look = args[1];
        const ret = args[2];
        if (!key || "cells" in key || !look || !("cells" in look) || !ret || !("cells" in ret)) {
          throw new Error(ERR_VALUE);
        }
        guardSelf(look.box);
        guardSelf(ret.box);
        if (look.cells.length !== ret.cells.length) throw new Error(ERR_VALUE);
        for (let k = 0; k < look.cells.length; k++) {
          const { r, c } = look.cells[k];
          if (!matchCriteria(rows[r]?.[c] ?? "", key.v)) continue;
          return cellValue(ret.cells[k].r, ret.cells[k].c);
        }
        const miss = args[3];
        if (miss && !("cells" in miss)) return miss.v;
        throw new Error(ERR_NA);
      }
      case "IFS": {
        if (args.length < 2 || args.length % 2) throw new Error(ERR_VALUE);
        for (let i = 0; i < args.length; i += 2) {
          const cond = args[i];
          const val = args[i + 1];
          if (!cond || "cells" in cond || !val || "cells" in val) throw new Error(ERR_VALUE);
          if (truthy(cond.v)) return val.v;
        }
        throw new Error(ERR_NA);
      }
      case "SWITCH": {
        const subject = args[0];
        if (!subject || "cells" in subject) throw new Error(ERR_VALUE);
        let i = 1;
        for (; i + 1 < args.length; i += 2) {
          const cand = args[i];
          const res = args[i + 1];
          if (!cand || "cells" in cand || !res || "cells" in res) throw new Error(ERR_VALUE);
          const same = typeof subject.v === "number" && typeof cand.v === "number" ? subject.v === cand.v : String(subject.v).toLowerCase() === String(cand.v).toLowerCase();
          if (same) return res.v;
        }
        const dflt2 = args[i];
        if (dflt2 && !("cells" in dflt2)) return dflt2.v;
        throw new Error(ERR_NA);
      }
      case "VLOOKUP": {
        const key = args[0];
        const table = args[1];
        if (!key || "cells" in key || !table || !("cells" in table)) {
          throw new Error(ERR_VALUE);
        }
        guardSelf(table.box);
        const at = Math.round(asNum(args[2]));
        if (at < 1 || table.box.c1 + at - 1 > table.box.c2) throw new Error(REF_DEAD);
        for (let r = table.box.r1; r <= table.box.r2; r++) {
          if (!matchCriteria(rows[r]?.[table.box.c1] ?? "", key.v)) continue;
          return cellValue(r, table.box.c1 + at - 1);
        }
        throw new Error(ERR_NA);
      }
      case "MATCH": {
        const key = args[0];
        const range = args[1];
        if (!key || "cells" in key || !range || !("cells" in range)) throw new Error(ERR_VALUE);
        guardSelf(range.box);
        let k = 0;
        for (let r = range.box.r1; r <= range.box.r2; r++) {
          for (let c = range.box.c1; c <= range.box.c2; c++) {
            k++;
            if (matchCriteria(rows[r]?.[c] ?? "", key.v)) return k;
          }
        }
        throw new Error(ERR_NA);
      }
      case "INDEX": {
        const range = args[0];
        if (!range || !("cells" in range)) throw new Error(ERR_VALUE);
        guardSelf(range.box);
        const rr = Math.round(asNum(args[1]));
        const cc = args.length > 2 ? Math.round(asNum(args[2])) : 1;
        const r = range.box.r1 + rr - 1;
        const c = range.box.c1 + cc - 1;
        if (rr < 1 || cc < 1 || r > range.box.r2 || c > range.box.c2) throw new Error(REF_DEAD);
        return cellValue(r, c);
      }
      case "YEAR":
      case "MONTH":
      case "DAY": {
        const d = dateArg(args[0]);
        if (!d) throw new Error(ERR_VALUE);
        return name === "YEAR" ? d.y : name === "MONTH" ? d.m : d.d;
      }
      default:
        return enhancedFn(name, args, {
          numAt,
          cellValue,
          guardSelf,
          nums,
          asNum,
          asText,
          truthy,
          ifsTest,
          text: (r, c) => plainCellText(rows[r]?.[c] ?? ""),
          rawAt: (r, c) => rows[r]?.[c] ?? "",
          now: nowDate
        });
    }
  }
  function endOfArg() {
    let depth = 0;
    while (p < toks.length) {
      const tk = toks[p];
      if (tk.t === "lp") depth++;
      else if (tk.t === "rp") {
        if (depth === 0) return tk;
        depth--;
      } else if (tk.t === "comma" && depth === 0) return tk;
      p++;
    }
    return void 0;
  }
  function ifErrorCall() {
    const startP = p;
    let ok = true;
    let value = "";
    try {
      value = cmp();
    } catch {
      ok = false;
      p = startP;
    }
    if (endOfArg()?.t !== "comma") throw new Error(ERR_VALUE);
    p++;
    if (ok) {
      endOfArg();
      if (next()?.t !== "rp") throw new Error(ERR_NAME);
      return value;
    }
    const fallback = cmp();
    if (next()?.t !== "rp") throw new Error(ERR_NAME);
    return fallback;
  }
  function factor() {
    const t2 = next();
    if (!t2) throw new Error(ERR_NAME);
    if (t2.t === "num") return t2.v;
    if (t2.t === "str") return t2.v;
    if (t2.t === "err") throw new Error(t2.v);
    if (t2.t === "ref") return refValue(t2.row, t2.col, segOf(t2.sh));
    if (t2.t === "op" && (t2.v === "-" || t2.v === "+")) {
      const v = factor();
      if (typeof v !== "number") throw new Error(ERR_VALUE);
      return t2.v === "-" ? -v : v;
    }
    if (t2.t === "fn") {
      const lp = next();
      if (lp?.t !== "lp") throw new Error(ERR_NAME);
      return t2.v === "IFERROR" ? ifErrorCall() : fnCall(t2.v);
    }
    if (t2.t === "lp") {
      const v = cmp();
      if (next()?.t !== "rp") throw new Error(ERR_NAME);
      return v;
    }
    throw new Error(ERR_NAME);
  }
  function pct() {
    let v = factor();
    while (peek()?.t === "op" && peek().v === "%") {
      next();
      if (typeof v !== "number") throw new Error(ERR_VALUE);
      v = v / 100;
    }
    return v;
  }
  function power() {
    const base = pct();
    const t2 = peek();
    if (t2?.t === "op" && t2.v === "^") {
      next();
      const exp = power();
      if (typeof base !== "number" || typeof exp !== "number") throw new Error(ERR_VALUE);
      return Math.pow(base, exp);
    }
    return base;
  }
  function term() {
    let v = power();
    for (; ; ) {
      const t2 = peek();
      if (t2?.t === "op" && (t2.v === "*" || t2.v === "/")) {
        next();
        const rhs = power();
        if (typeof v !== "number" || typeof rhs !== "number") throw new Error(ERR_VALUE);
        if (t2.v === "/" && rhs === 0) throw new Error(ERR_DIV0);
        v = t2.v === "*" ? v * rhs : v / rhs;
      } else return v;
    }
  }
  function add() {
    let v = term();
    for (; ; ) {
      const t2 = peek();
      if (t2?.t === "op" && (t2.v === "+" || t2.v === "-")) {
        next();
        const rhs = term();
        if (typeof v !== "number" || typeof rhs !== "number") {
          v = dateArith(v, rhs, t2.v);
          continue;
        }
        v = t2.v === "+" ? v + rhs : v - rhs;
      } else return v;
    }
  }
  function concat() {
    let v = add();
    for (; ; ) {
      const t2 = peek();
      if (t2?.t === "op" && t2.v === "&") {
        next();
        const rhs = add();
        v = `${v}${rhs}`;
      } else return v;
    }
  }
  function cmp() {
    const a = concat();
    const t2 = peek();
    if (t2?.t === "op" && [">", "<", ">=", "<=", "=", "<>"].includes(t2.v)) {
      next();
      const b = concat();
      let res;
      if (typeof a === "number" && typeof b === "number") {
        res = t2.v === ">" ? a > b : t2.v === "<" ? a < b : t2.v === ">=" ? a >= b : t2.v === "<=" ? a <= b : t2.v === "=" ? a === b : a !== b;
      } else if (typeof a === "string" && typeof b === "string") {
        const x = a.toLowerCase();
        const y = b.toLowerCase();
        res = t2.v === ">" ? x > y : t2.v === "<" ? x < y : t2.v === ">=" ? x >= y : t2.v === "<=" ? x <= y : t2.v === "=" ? x === y : x !== y;
      } else throw new Error(ERR_VALUE);
      return res ? 1 : 0;
    }
    return a;
  }
  const result = cmp();
  if (p !== toks.length) throw new Error(ERR_NAME);
  if (typeof result === "number" && !isFinite(result)) throw new Error(ERR_NUM);
  return result;
}
var pad2e = (n) => String(n).padStart(2, "0");
function isoDate(p) {
  return `${p.y}-${pad2e(p.m)}-${pad2e(p.d)}`;
}
var SERIAL_EPOCH = 25569;
function dateFromValue(v) {
  if (typeof v === "number") {
    if (!isFinite(v) || v < 1) return null;
    return dateFromDayNumber(Math.floor(v) - SERIAL_EPOCH);
  }
  const s = v.trim();
  const d = parseDateCell(s) ?? parseDateCell(s.split(/[ T]/)[0] ?? "");
  return d;
}
function dateArg(a) {
  if (!a || "cells" in a) throw new Error(ERR_VALUE);
  const d = dateFromValue(a.v);
  if (!d) throw new Error(ERR_VALUE);
  return d;
}
function dateArith(a, b, op) {
  const da = typeof a === "string" ? dateFromValue(a) : null;
  const db = typeof b === "string" ? dateFromValue(b) : null;
  if (da && typeof b === "number") return isoDate(dateFromDayNumber(dayNumber(da) + (op === "+" ? Math.trunc(b) : -Math.trunc(b))));
  if (db && typeof a === "number" && op === "+") return isoDate(dateFromDayNumber(dayNumber(db) + Math.trunc(a)));
  if (da && db && op === "-") return dayNumber(da) - dayNumber(db);
  throw new Error(ERR_VALUE);
}
function isWeekend(dn) {
  const wd = new Date(dn * 864e5).getUTCDay();
  return wd === 0 || wd === 6;
}
function enhancedFn(name, args, env) {
  const { asNum, asText } = env;
  const one = (f) => {
    const v = f(asNum(args[0]));
    if (!isFinite(v)) throw new Error(ERR_NUM);
    return v;
  };
  const holidays = (a) => {
    const out = /* @__PURE__ */ new Set();
    if (!a) return out;
    if ("cells" in a) {
      for (const { r, c } of a.cells) {
        const d = dateFromValue(env.text(r, c));
        if (d) out.add(dayNumber(d));
      }
    } else {
      const d = dateFromValue(a.v);
      if (d) out.add(dayNumber(d));
    }
    return out;
  };
  const flat = (list2) => {
    const out = [];
    for (const a of list2) {
      if ("cells" in a) for (const { r, c } of a.cells) out.push(env.cellValue(r, c));
      else out.push(a.v);
    }
    return out;
  };
  switch (name) {
    case "TRUE":
      return 1;
    case "FALSE":
      return 0;
    case "PI":
      return Math.PI;
    case "SIN":
      return one(Math.sin);
    case "COS":
      return one(Math.cos);
    case "TAN":
      return one(Math.tan);
    case "ASIN":
    case "ACOS": {
      const x = asNum(args[0]);
      if (x < -1 || x > 1) throw new Error(ERR_NUM);
      return name === "ASIN" ? Math.asin(x) : Math.acos(x);
    }
    case "ATAN":
      return one(Math.atan);
    case "ATAN2": {
      const x = asNum(args[0]);
      const y = asNum(args[1]);
      if (x === 0 && y === 0) throw new Error(ERR_DIV0);
      return Math.atan2(y, x);
    }
    case "RADIANS":
      return asNum(args[0]) * Math.PI / 180;
    case "DEGREES":
      return asNum(args[0]) * 180 / Math.PI;
    case "EXP":
      return one(Math.exp);
    case "LN": {
      const x = asNum(args[0]);
      if (x <= 0) throw new Error(ERR_NUM);
      return Math.log(x);
    }
    case "LOG10":
    case "LOG": {
      const x = asNum(args[0]);
      const base = name === "LOG" && args.length > 1 ? asNum(args[1]) : 10;
      if (x <= 0 || base <= 0 || base === 1) throw new Error(ERR_NUM);
      return base === 10 ? Math.log10(x) : Math.log(x) / Math.log(base);
    }
    case "SIGN":
      return Math.sign(asNum(args[0]));
    case "CEILING":
    case "FLOOR": {
      const x = asNum(args[0]);
      const sig = args.length > 1 ? asNum(args[1]) : 1;
      if (sig === 0) return 0;
      const f = name === "CEILING" ? Math.ceil : Math.floor;
      return Math.round(f(x / sig) * sig * 1e12) / 1e12;
    }
    case "LARGE":
    case "SMALL": {
      const v = env.nums(args.slice(0, 1)).sort((a, b) => name === "LARGE" ? b - a : a - b);
      const k = Math.round(asNum(args[1]));
      if (k < 1 || k > v.length) throw new Error(ERR_NUM);
      return v[k - 1];
    }
    case "RANK": {
      const x = asNum(args[0]);
      const v = env.nums(args.slice(1, 2));
      const asc = args.length > 2 && asNum(args[2]) !== 0;
      if (!v.includes(x)) throw new Error(ERR_NA);
      return 1 + v.filter((y) => asc ? y < x : y > x).length;
    }
    case "VAR":
    case "VARP":
    case "STDEVP": {
      const v = env.nums();
      const pop = name !== "VAR";
      if (v.length < (pop ? 1 : 2)) throw new Error(ERR_DIV0);
      const mean = v.reduce((a, b) => a + b, 0) / v.length;
      const ss = v.reduce((a, b) => a + (b - mean) ** 2, 0) / (v.length - (pop ? 0 : 1));
      return name === "STDEVP" ? Math.sqrt(ss) : ss;
    }
    case "MAXIFS":
    case "MINIFS": {
      const target = args[0];
      if (!target || !("cells" in target)) throw new Error(ERR_VALUE);
      const pass = env.ifsTest(args.slice(1), target.cells.length);
      const hits = [];
      for (let k = 0; k < target.cells.length; k++) {
        if (!pass(k)) continue;
        const v = env.numAt(target.cells[k].r, target.cells[k].c);
        if (v != null) hits.push(v);
      }
      if (!hits.length) return 0;
      return name === "MAXIFS" ? Math.max(...hits) : Math.min(...hits);
    }
    case "HLOOKUP": {
      const key = args[0];
      const table = args[1];
      if (!key || "cells" in key || !table || !("cells" in table)) throw new Error(ERR_VALUE);
      env.guardSelf(table.box);
      const at = Math.round(asNum(args[2]));
      if (at < 1 || table.box.r1 + at - 1 > table.box.r2) throw new Error(REF_DEAD);
      for (let c = table.box.c1; c <= table.box.c2; c++) {
        if (!matchCriteria(env.rawAt(table.box.r1, c), key.v)) continue;
        return env.cellValue(table.box.r1 + at - 1, c);
      }
      throw new Error(ERR_NA);
    }
    case "TEXTJOIN": {
      const delim = asText(args[0]);
      const skipEmpty = args[1] && !("cells" in args[1]) ? env.truthy(args[1].v) : true;
      const parts = flat(args.slice(2)).map(String);
      return parts.filter((p) => !skipEmpty || p !== "").join(delim);
    }
    case "SUBSTITUTE": {
      const text = asText(args[0]);
      const from = asText(args[1]);
      const to = asText(args[2]);
      if (!from) return text;
      if (args.length > 3) {
        const nth = Math.round(asNum(args[3]));
        if (nth < 1) throw new Error(ERR_VALUE);
        let idx = -1;
        for (let k = 0; k < nth; k++) {
          idx = text.indexOf(from, idx + 1);
          if (idx < 0) return text;
        }
        return text.slice(0, idx) + to + text.slice(idx + from.length);
      }
      return text.split(from).join(to);
    }
    case "FIND":
    case "SEARCH": {
      const needle = asText(args[0]);
      const hay = asText(args[1]);
      const from = args.length > 2 ? Math.round(asNum(args[2])) : 1;
      if (from < 1) throw new Error(ERR_VALUE);
      const i = name === "FIND" ? hay.indexOf(needle, from - 1) : hay.toLowerCase().indexOf(needle.toLowerCase(), from - 1);
      if (i < 0) throw new Error(ERR_VALUE);
      return i + 1;
    }
    case "VALUE": {
      const a = args[0];
      if (a && !("cells" in a) && typeof a.v === "number") return a.v;
      const n = parseNumeric(asText(a));
      if (!n) throw new Error(ERR_VALUE);
      return n.value;
    }
    case "REPT": {
      const n = Math.round(asNum(args[1]));
      if (n < 0 || n > 1e3) throw new Error(ERR_VALUE);
      return asText(args[0]).repeat(n);
    }
    case "PROPER":
      return asText(args[0]).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (_m, a, b) => a + b.toUpperCase());
    case "TODAY": {
      const d = env.now();
      return isoDate({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() });
    }
    case "NOW": {
      const d = env.now();
      return `${isoDate({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() })} ${pad2e(d.getHours())}:${pad2e(d.getMinutes())}`;
    }
    case "DATE": {
      const y = Math.trunc(asNum(args[0]));
      const m = Math.trunc(asNum(args[1]));
      const d = Math.trunc(asNum(args[2]));
      const t2 = new Date(Date.UTC(y, m - 1, d));
      if (isNaN(t2.getTime())) throw new Error(ERR_NUM);
      return isoDate({ y: t2.getUTCFullYear(), m: t2.getUTCMonth() + 1, d: t2.getUTCDate() });
    }
    case "DAYS":
      return dayNumber(dateArg(args[0])) - dayNumber(dateArg(args[1]));
    case "EDATE":
    case "EOMONTH": {
      const d = dateArg(args[0]);
      const k = Math.trunc(asNum(args[1]));
      const t2 = new Date(Date.UTC(d.y, d.m - 1 + k + (name === "EOMONTH" ? 1 : 0), name === "EOMONTH" ? 0 : 1));
      if (name === "EDATE") {
        const last = new Date(Date.UTC(t2.getUTCFullYear(), t2.getUTCMonth() + 1, 0)).getUTCDate();
        t2.setUTCDate(Math.min(d.d, last));
      }
      return isoDate({ y: t2.getUTCFullYear(), m: t2.getUTCMonth() + 1, d: t2.getUTCDate() });
    }
    case "WEEKDAY": {
      const dn = dayNumber(dateArg(args[0]));
      const wd = new Date(dn * 864e5).getUTCDay();
      const type = args.length > 1 ? Math.round(asNum(args[1])) : 1;
      if (type === 2) return wd === 0 ? 7 : wd;
      if (type === 3) return wd === 0 ? 6 : wd - 1;
      return wd + 1;
    }
    case "HOUR":
    case "MINUTE":
    case "SECOND": {
      const a = args[0];
      if (!a || "cells" in a) throw new Error(ERR_VALUE);
      const txt = String(a.v);
      const tm = parseTimeCell(txt.includes(" ") ? txt.split(" ").pop() ?? "" : txt);
      if (!tm) throw new Error(ERR_VALUE);
      return name === "HOUR" ? tm.h : name === "MINUTE" ? tm.min : tm.s ?? 0;
    }
    case "NETWORKDAYS": {
      const a = dayNumber(dateArg(args[0]));
      const b = dayNumber(dateArg(args[1]));
      const hol = holidays(args[2]);
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      if (hi - lo > 1e5) throw new Error(ERR_NUM);
      let n = 0;
      for (let dn = lo; dn <= hi; dn++) if (!isWeekend(dn) && !hol.has(dn)) n++;
      return a <= b ? n : -n;
    }
    case "WORKDAY": {
      let dn = dayNumber(dateArg(args[0]));
      let k = Math.trunc(asNum(args[1]));
      if (Math.abs(k) > 1e5) throw new Error(ERR_NUM);
      const hol = holidays(args[2]);
      const step = k < 0 ? -1 : 1;
      while (k !== 0) {
        dn += step;
        if (!isWeekend(dn) && !hol.has(dn)) k -= step;
      }
      return isoDate(dateFromDayNumber(dn));
    }
    default:
      throw new Error(ERR_NAME);
  }
}
function formatFormulaResult(v) {
  if (typeof v === "string") return v.replace(/\|/g, "\\|");
  if (v !== 0 && Math.abs(v) < 1e-3) return String(Number(v.toPrecision(6)));
  return String(Math.round(v * 1e4) / 1e4);
}
function looksLikeFormula(inner) {
  if (/^=\s*\[[^\]\n|]+\][^!\s]+!/.test(inner)) return true;
  const q = RE_SHEET.exec(inner.replace(/^=\s*/, ""));
  if (inner.trimStart().startsWith("=") && q && !/^[A-Za-z]{1,3}\d+$/.test(q[2])) return true;
  return new RegExp(`^=\\s*(?:${FN_NAMES}|\\(|-|\\d|['"]|#|\\$|[A-Za-z]{1,2}\\d)`, "i").test(inner);
}
function planSetCellValue(lines, target, raw) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return null;
  const col = Math.min(target.col, r.cellCount - 1);
  const parsed = parseCellContent(r.pieces[col + 1]);
  const t2 = raw.trim().replace(/\|/g, "\\|");
  let rebuilt;
  if (t2.startsWith("=")) {
    const g = tableGrid(lines, ln2);
    let value = "#ERR";
    if (g) {
      try {
        value = formatFormulaResult(evalFormula(t2, g.rows, gridRowOf(g, ln2), col, filteredRows(lines, ln2), docFormulaContext(lines, ln2)));
      } catch (e) {
        value = formulaErrorText(e);
      }
    }
    rebuilt = buildCellContent(value, parsed.bg, parsed.fg, null, t2, parsed.borders, parsed.fmt, parsed.hl, parsed);
  } else {
    const parts = cellTextParts(parsed.inner);
    const kept = t2 ? parts.lead + t2 + parts.trail : "";
    rebuilt = buildCellContent(kept, parsed.bg, parsed.fg, null, null, parsed.borders, parsed.fmt, parsed.hl, parsed);
  }
  r.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  const text = r.prefix + r.pieces.join("|");
  return { edits: text === lines[ln2] ? [] : [{ line: ln2, text }], cursorLine: ln2, cursorCh: cursorForCol(text, col) };
}
var RULE_OPS = "gt|lt|eq|contains|between|empty|notempty|regex|scale|bar|icon|ge|le|ne|outside|dup|uniq|max|min|formula";
function encodeRuleValue(op, value) {
  return op === "formula" ? encodeURIComponent(value) : value.replace(/[:"|;]/g, " ").trim();
}
function decodeRuleValue(op, value) {
  if (op !== "formula") return value;
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}
function dupKey(inner) {
  const n = parseNumeric(inner);
  return n ? `n:${n.value}` : `s:${normalizeText(inner).trim().toLowerCase()}`;
}
var ICON_SETS = ["arrows", "traffic", "symbols"];
var SPARK_BARS = "\u2581\u2582\u2583\u2584\u2585\u2586\u2587\u2588";
function sparkline(values, style = "bars") {
  const nums = values.filter((v) => v != null);
  if (!nums.length) return "";
  if (style === "win") {
    return nums.map((v) => v > 0 ? "\u2580" : v < 0 ? "\u2584" : "\u2500").join("");
  }
  const min = Math.min(...nums);
  const max2 = Math.max(...nums);
  const span = max2 - min;
  const top = SPARK_BARS.length - 1;
  if (span === 0) return SPARK_BARS[Math.floor(top / 2)].repeat(nums.length);
  return nums.map((v) => SPARK_BARS[Math.round((v - min) / span * top)]).join("");
}
function iconBands(values, bands = 3) {
  const n = Math.max(2, Math.min(5, Math.round(bands)));
  const nums = values.filter((v) => v != null);
  if (!nums.length) return values.map(() => null);
  const min = Math.min(...nums);
  const max2 = Math.max(...nums);
  const span = max2 - min;
  return values.map((v) => {
    if (v == null) return null;
    if (span === 0) return 0;
    const pct = (v - min) / span * 100;
    for (let i = 0; i < n - 1; i++) {
      if (pct >= 100 * (n - 1 - i) / n) return i;
    }
    return n - 1;
  });
}
function barPercents(values) {
  const nums = values.filter((v) => v != null);
  if (!nums.length) return values.map(() => null);
  const base = Math.min(0, ...nums);
  const top = Math.max(0, ...nums);
  const span = top - base;
  return values.map(
    (v) => v == null ? null : span === 0 ? 100 : Math.max(0, Math.min(100, Math.round((v - base) / span * 100)))
  );
}
function betweenBounds(value) {
  const parts = value.split("~");
  if (parts.length !== 2) return [null, null];
  const a = parseNumeric(parts[0].trim());
  const b = parseNumeric(parts[1].trim());
  if (!a || !b) return [null, null];
  return [Math.min(a.value, b.value), Math.max(a.value, b.value)];
}
function scaleColors(value) {
  const parts = value.split("~");
  if (parts.length !== 2) return null;
  const ok = (s) => /^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/.test(s.trim());
  return ok(parts[0]) && ok(parts[1]) ? [parts[0].trim(), parts[1].trim()] : null;
}
function lerpHex(lo, hi, t2) {
  const a = hexToRgb(lo);
  const b = hexToRgb(hi);
  if (!a || !b) return lo;
  const k = Math.max(0, Math.min(1, t2));
  return rgbToHex(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
}
function scaleOwns(color, lo, hi) {
  if (!color) return false;
  const c = hexToRgb(color);
  const a = hexToRgb(lo);
  const b = hexToRgb(hi);
  if (!c || !a || !b) return false;
  return c.every((v, i) => v >= Math.min(a[i], b[i]) && v <= Math.max(a[i], b[i]));
}
function ruleHit(inner, op, value, ctx) {
  const n = parseNumeric(inner);
  const vn = parseNumeric(value);
  if (op === "ge" || op === "le") return !!n && !!vn && (op === "ge" ? n.value >= vn.value : n.value <= vn.value);
  if (op === "ne") {
    if (!normalizeText(inner).trim()) return false;
    return n && vn ? n.value !== vn.value : normalizeText(inner).toLowerCase() !== value.toLowerCase();
  }
  if (op === "outside") {
    const [lo, hi] = betweenBounds(value);
    return lo != null && hi != null && !!n && (n.value < lo || n.value > hi);
  }
  if (op === "dup" || op === "uniq") {
    if (!normalizeText(inner).trim() || !ctx?.counts) return false;
    const k = ctx.counts.get(dupKey(inner)) ?? 0;
    return op === "dup" ? k > 1 : k === 1;
  }
  if (op === "max" || op === "min") {
    const target = op === "max" ? ctx?.max : ctx?.min;
    return !!n && target != null && n.value === target;
  }
  if (op === "formula") return !!value && !!ctx?.evalFor && ctx.evalFor(value);
  if (op === "contains") return !!value && normalizeText(inner).toLowerCase().includes(value.toLowerCase());
  if (op === "gt" || op === "lt") return !!n && !!vn && (op === "gt" ? n.value > vn.value : n.value < vn.value);
  if (op === "empty") return !normalizeText(inner).trim();
  if (op === "notempty") return !!normalizeText(inner).trim();
  if (op === "between") {
    const [lo, hi] = betweenBounds(value);
    return lo != null && hi != null && !!n && n.value >= lo && n.value <= hi;
  }
  if (op === "regex") {
    if (!value) return false;
    try {
      return new RegExp(value, "i").test(normalizeText(inner));
    } catch {
      return false;
    }
  }
  if (op === "bar" || op === "icon") return false;
  if (op === "scale") return !!n;
  return n && vn ? n.value === vn.value : normalizeText(inner).toLowerCase() === value.toLowerCase();
}
function planApplyRule(lines, target, rule) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0) return null;
  let sb = null;
  if (rule.op === "scale") {
    const cols = scaleColors(rule.value);
    if (!cols) return null;
    let min = Infinity;
    let max2 = -Infinity;
    for (let i = delimIdx + 1; i <= end; i++) {
      const r = parseRow(lines[i]);
      if (!r || r.isDelim || col >= r.cellCount) continue;
      const n = parseNumeric(parseCellContent(r.pieces[col + 1]).inner);
      if (n) {
        min = Math.min(min, n.value);
        max2 = Math.max(max2, n.value);
      }
    }
    if (min === Infinity) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col), matched: 0 };
    sb = { lo: cols[0], hi: cols[1], min, max: max2 };
  }
  const edits = [];
  let matched = 0;
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim || col >= r.cellCount) continue;
    const parsed = parseCellContent(r.pieces[col + 1]);
    if (!ruleHit(parsed.inner, rule.op, rule.value)) continue;
    matched++;
    const bg = sb ? lerpHex(sb.lo, sb.hi, sb.max > sb.min ? (parseNumeric(parsed.inner).value - sb.min) / (sb.max - sb.min) : 0.5) : rule.bg ?? parsed.bg;
    const next = ` ${buildCellContent(parsed.inner, bg, rule.fg ?? parsed.fg, parsed.calc, parsed.formula, parsed.borders, parsed.fmt, rule.bg || sb ? false : parsed.hl, parsed)} `;
    if (next !== r.pieces[col + 1]) {
      r.pieces[col + 1] = next;
      edits.push({ line: i, text: r.prefix + r.pieces.join("|") });
    }
  }
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col), matched };
}
function parseRuleTag(tag) {
  const m = tag.match(new RegExp(`^(${RULE_OPS}):([^:]*):([^:]*):([^:]*)$`));
  if (!m) return null;
  return { op: m[1], value: decodeRuleValue(m[1], m[2]), bg: m[3] === "-" ? null : m[3], fg: m[4] === "-" ? null : m[4] };
}
function parseRuleTags(tag) {
  const out = [];
  for (const part of tag.split(";")) {
    const r = parseRuleTag(part.trim());
    if (r) out.push(r);
  }
  return out;
}
function listSafe(s) {
  return s.replace(/["|~]/g, " ").replace(/\s+/g, " ").trim();
}
function listTag(values) {
  const out = [];
  for (const v of values) {
    const s = listSafe(v);
    if (s && !out.includes(s)) out.push(s);
  }
  return out.length ? out.join("~") : null;
}
function listValues(tag) {
  return tag ? tag.split("~").filter((v) => v.length) : [];
}
function columnListAt(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return [];
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return [];
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return [];
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return [];
  return listValues(parseCellContent(hr.pieces[col + 1]).list);
}
function columnDistinct(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return [];
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return [];
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0) return [];
  const out = [];
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim || col >= r.cellCount) continue;
    const v = listSafe(normalizeText(parseCellContent(r.pieces[col + 1]).inner));
    if (v && !out.includes(v)) out.push(v);
  }
  return out;
}
function planSetColumnList(lines, target, values) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return null;
  const hp = parseCellContent(hr.pieces[col + 1]);
  const tag = listTag(values);
  if ((hp.list ?? null) === tag) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
  const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, list: tag });
  hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return {
    edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }],
    cursorLine: ln2,
    cursorCh: cursorForCol(lines[ln2], col)
  };
}
var FILTER_OPS = "in|ex|gt|lt|eq|contains|starts|ends|between|empty|notempty";
function fltSafe(s) {
  return s.replace(/[:"|;~]/g, " ").replace(/\s+/g, " ").trim();
}
function filterTag(f) {
  if (!f) return null;
  if ((f.op === "in" || f.op === "ex") && !f.value) return null;
  return `${f.op}:${f.op === "in" || f.op === "ex" ? f.value : f.value.replace(/[:"|;]/g, " ").trim()}`;
}
function parseFilterTag(tag) {
  if (!tag) return null;
  const m = tag.match(new RegExp(`^(${FILTER_OPS}):([\\s\\S]*)$`));
  return m ? { op: m[1], value: m[2] } : null;
}
var FLT_BLANK = " ";
function filterValues(f) {
  return f.value ? f.value.split("~").map((v) => v === FLT_BLANK ? "" : v) : [];
}
function fltValue(s) {
  return fltSafe(s) || FLT_BLANK;
}
function filterHit(inner, f) {
  if (!f) return true;
  const text = normalizeText(inner).trim();
  if (f.op === "in" || f.op === "ex") {
    const has = filterValues(f).includes(fltSafe(text));
    return f.op === "in" ? has : !has;
  }
  if (f.op === "starts") return !!f.value && text.toLowerCase().startsWith(f.value.toLowerCase());
  if (f.op === "ends") return !!f.value && text.toLowerCase().endsWith(f.value.toLowerCase());
  return ruleHit(inner, f.op, f.value);
}
function planSetColumnFilter(lines, target, filter) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return null;
  const hp = parseCellContent(hr.pieces[col + 1]);
  const tag = filterTag(filter);
  if ((hp.flt ?? null) === tag) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
  const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, flt: tag });
  hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return {
    edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }],
    cursorLine: ln2,
    cursorCh: cursorForCol(lines[ln2], col)
  };
}
function filteredRows(lines, ln2) {
  const out = /* @__PURE__ */ new Set();
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return out;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return out;
  const filters = [];
  let any = false;
  for (let c = 0; c < hr.cellCount; c++) {
    const f = parseFilterTag(parseCellContent(hr.pieces[c + 1]).flt);
    filters.push(f);
    if (f) any = true;
  }
  if (!any) return out;
  let grid = 0;
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    if (grid > 0) {
      for (let c = 0; c < filters.length; c++) {
        if (!filters[c] || c >= r.cellCount) continue;
        if (!filterHit(parseCellContent(r.pieces[c + 1]).inner, filters[c])) {
          out.add(grid);
          break;
        }
      }
    }
    grid++;
  }
  return out;
}
function planClearFilters(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  let cleared = 0;
  for (let c = 0; c < hr.cellCount; c++) {
    const hp = parseCellContent(hr.pieces[c + 1]);
    if (!hp.flt) continue;
    const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, flt: null });
    hr.pieces[c + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
    cleared++;
  }
  const text = hr.prefix + hr.pieces.join("|");
  return {
    edits: cleared ? [{ line: start, text }] : [],
    cursorLine: ln2,
    cursorCh: cursorForCol(lines[ln2], 0),
    cleared
  };
}
function columnRulesAt(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return [];
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return [];
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return [];
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return [];
  const tag = parseCellContent(hr.pieces[col + 1]).rule;
  return tag ? parseRuleTags(tag) : [];
}
function planSetColumnRules(lines, target, rules) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return null;
  const hp = parseCellContent(hr.pieces[col + 1]);
  const keep = (hp.rule ?? "").split(";").map((x) => x.trim()).filter((x) => x.startsWith("val:"));
  const parts = [...rules.map((r) => `${r.op}:${encodeRuleValue(r.op, r.value)}:${r.bg ?? "-"}:${r.fg ?? "-"}`), ...keep];
  const tag = parts.length ? parts.join(";") : null;
  const edits = [];
  if ((hp.rule ?? null) !== tag) {
    const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, rule: tag });
    hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
    edits.push({ line: start, text: hr.prefix + hr.pieces.join("|") });
  }
  const work = lines.slice();
  for (const e of edits) work[e.line] = e.text;
  edits.push(...applyLiveRules(work));
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col), active: rules.length };
}
function applyLiveRules(lines) {
  const out = [];
  const norm = (x) => x ? shortHex(x).toUpperCase() : null;
  let i = 0;
  while (i < lines.length) {
    if (!parseRow(lines[i])) {
      i++;
      continue;
    }
    let end = i;
    while (end < lines.length - 1 && parseRow(lines[end + 1])) end++;
    let delimIdx = -1;
    for (let k = i; k <= end; k++) {
      if (parseRow(lines[k])?.isDelim) {
        delimIdx = k;
        break;
      }
    }
    const hr = delimIdx > i ? parseRow(lines[i]) : null;
    if (hr && !hr.isDelim) {
      const rules = /* @__PURE__ */ new Map();
      for (let c = 0; c < hr.cellCount; c++) {
        const tag = parseCellContent(hr.pieces[c + 1]).rule;
        const specs = tag ? parseRuleTags(tag) : [];
        if (specs.length) rules.set(c, specs);
      }
      if (rules.size) {
        const scaleCtx = /* @__PURE__ */ new Map();
        for (const [c, specs] of rules) {
          const sc = specs.find((s) => s.op === "scale");
          const cols = sc ? scaleColors(sc.value) : null;
          if (!cols) continue;
          let min = Infinity;
          let max2 = -Infinity;
          for (let li = delimIdx + 1; li <= end; li++) {
            const r = parseRow(lines[li]);
            if (!r || r.isDelim || c >= r.cellCount) continue;
            const n = parseNumeric(parseCellContent(r.pieces[c + 1]).inner);
            if (n) {
              min = Math.min(min, n.value);
              max2 = Math.max(max2, n.value);
            }
          }
          if (min !== Infinity) scaleCtx.set(c, { lo: cols[0], hi: cols[1], min, max: max2 });
        }
        const colCtx = /* @__PURE__ */ new Map();
        let grid;
        for (const [c, specs] of rules) {
          if (!specs.some((sp) => sp.op === "dup" || sp.op === "uniq" || sp.op === "max" || sp.op === "min")) continue;
          const counts = /* @__PURE__ */ new Map();
          let max2 = -Infinity;
          let min = Infinity;
          for (let li = delimIdx + 1; li <= end; li++) {
            const r = parseRow(lines[li]);
            if (!r || r.isDelim || c >= r.cellCount) continue;
            const inner = parseCellContent(r.pieces[c + 1]).inner;
            if (normalizeText(inner).trim()) counts.set(dupKey(inner), (counts.get(dupKey(inner)) ?? 0) + 1);
            const n = parseNumeric(inner);
            if (n) {
              max2 = Math.max(max2, n.value);
              min = Math.min(min, n.value);
            }
          }
          colCtx.set(c, { counts, max: max2 === -Infinity ? void 0 : max2, min: min === Infinity ? void 0 : min });
        }
        for (let li = delimIdx + 1; li <= end; li++) {
          const r = parseRow(lines[li]);
          if (!r || r.isDelim) continue;
          let changed = false;
          for (const [c, specs] of rules) {
            const base = colCtx.get(c) ?? {};
            const rowCtx = specs.some((sp) => sp.op === "formula") ? {
              ...base,
              evalFor: (f) => {
                if (grid === void 0) grid = tableGrid(lines, i);
                if (!grid) return false;
                const gr = gridRowOf(grid, li);
                const shifted = shiftFormulaRefs(f, { axis: "row", kind: "offset", delta: gr - 1 });
                try {
                  const v = evalFormula(shifted, grid.rows, -1, -1, void 0, docFormulaContext(lines, li));
                  return typeof v === "number" ? v !== 0 : v.length > 0 && v !== "0";
                } catch {
                  return false;
                }
              }
            } : base;
            if (c >= r.cellCount) continue;
            const parsed = parseCellContent(r.pieces[c + 1]);
            const winner = specs.find((s) => ruleHit(parsed.inner, s.op, s.value, rowCtx)) ?? null;
            let winBg = winner?.bg ?? null;
            if (winner?.op === "scale") {
              const sc = scaleCtx.get(c);
              const n = parseNumeric(parsed.inner);
              winBg = sc && n ? lerpHex(sc.lo, sc.hi, sc.max > sc.min ? (n.value - sc.min) / (sc.max - sc.min) : 0.5) : null;
            }
            const scb = scaleCtx.get(c);
            const bgOwned = parsed.bg != null && (specs.some((s) => norm(s.bg) === norm(parsed.bg)) || scb != null && scaleOwns(parsed.bg, scb.lo, scb.hi));
            const fgOwned = parsed.fg != null && specs.some((s) => norm(s.fg) === norm(parsed.fg));
            let nbg = parsed.bg;
            let nfg = parsed.fg;
            if (winBg) {
              if (parsed.bg == null || bgOwned) nbg = winBg;
            } else if (bgOwned) {
              nbg = null;
            }
            if (winner?.fg) {
              if (parsed.fg == null || fgOwned) nfg = winner.fg;
            } else if (fgOwned) {
              nfg = null;
            }
            if (norm(nbg) === norm(parsed.bg) && norm(nfg) === norm(parsed.fg)) continue;
            const rebuilt = buildCellContent(
              parsed.inner,
              nbg,
              nfg,
              parsed.calc,
              parsed.formula,
              parsed.borders,
              parsed.fmt,
              winBg && norm(nbg) === norm(winBg) ? false : parsed.hl,
              parsed
            );
            r.pieces[c + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
            changed = true;
          }
          if (changed) out.push({ line: li, text: r.prefix + r.pieces.join("|") });
        }
      }
    }
    i = end + 1;
  }
  return out;
}
function selectionStats(lines, targets) {
  const nums = [];
  for (const t2 of targets) {
    const r = parseRow(lines[t2.line] ?? "");
    if (!r || r.isDelim || t2.col >= r.cellCount) continue;
    const n = parseNumeric(parseCellContent(r.pieces[t2.col + 1]).inner);
    if (n) nums.push(n);
  }
  if (nums.length < 2) return null;
  let decimals = 0;
  for (const n of nums) decimals = Math.max(decimals, n.decimals);
  decimals = Math.min(decimals, 4);
  const currency = nums.every((n) => n.currency && n.currency === nums[0].currency) ? nums[0].currency : "";
  const fmt2 = (v, dec) => (v < 0 ? "-" : "") + currency + Math.abs(v).toFixed(dec);
  const total = nums.reduce((a, n) => a + n.value, 0);
  return { count: nums.length, sum: fmt2(total, decimals), avg: fmt2(total / nums.length, Math.min(4, Math.max(decimals, 2))) };
}
function cellDisplayText(piece) {
  let v = parseCellContent(piece).inner;
  for (let i = 0; i < 3; i++) {
    v = v.replace(/^\*\*([\s\S]+)\*\*$/, "$1").replace(/^\*([^*]|[^*][\s\S]*[^*])\*$/, "$1").replace(/^~~([\s\S]+)~~$/, "$1");
  }
  return v.replace(/\\\|/g, "|").trim();
}
function csvDisplayText(piece) {
  const v = cellDisplayText(piece);
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
function tableToCsv(lines, ln2) {
  const { start, end } = tableBounds(lines, ln2);
  const out = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    out.push(Array.from({ length: r.cellCount }, (_, c) => csvDisplayText(r.pieces[c + 1])).join(","));
  }
  return out.length ? out.join("\n") : null;
}
function hexToRgb(hex) {
  const m = hex.trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const n = parseInt(h, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function rgbToHex(r, g, b) {
  const h = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0");
  return ("#" + h(r) + h(g) + h(b)).toUpperCase();
}
var CHECKBOX_RE = /^\[( |x|X)\] ?/;
function planToggleCheckbox(lines, target, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  let lineNos = [ln2];
  if (scope === "column" || scope === "table") {
    const { start, end } = tableBounds(lines, ln2);
    lineNos = [];
    for (let i = start; i <= end; i++) lineNos.push(i);
  }
  const edits = [];
  for (const li of lineNos) {
    const r = parseRow(lines[li]);
    if (!r || r.isDelim) continue;
    const cols = scope === "row" || scope === "table" ? Array.from({ length: r.cellCount }, (_, i) => i) : target.col < r.cellCount ? [target.col] : [];
    let changed = false;
    for (const c of cols) {
      const parsed = parseCellContent(r.pieces[c + 1]);
      const inner = CHECKBOX_RE.test(parsed.inner) ? parsed.inner.replace(CHECKBOX_RE, "") : `[ ] ${parsed.inner}`.trimEnd();
      const rebuilt = buildCellContent(
        inner,
        parsed.bg,
        parsed.fg,
        parsed.calc,
        parsed.formula,
        parsed.borders,
        parsed.fmt,
        parsed.hl,
        parsed
      );
      const next = rebuilt ? ` ${rebuilt} ` : "   ";
      if (next !== r.pieces[c + 1]) {
        r.pieces[c + 1] = next;
        changed = true;
      }
    }
    if (changed) edits.push({ line: li, text: r.prefix + r.pieces.join("|") });
  }
  const lnText = edits.find((e) => e.line === ln2)?.text ?? lines[ln2];
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lnText, target.col) };
}
function planSetChecked(lines, target, checked) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return null;
  const col = Math.min(target.col, r.cellCount - 1);
  const parsed = parseCellContent(r.pieces[col + 1]);
  const mark = checked ? "[x] " : "[ ] ";
  const inner = CHECKBOX_RE.test(parsed.inner) ? parsed.inner.replace(CHECKBOX_RE, mark) : `${mark}${parsed.inner}`.trimEnd();
  const rebuilt = buildCellContent(
    inner,
    parsed.bg,
    parsed.fg,
    parsed.calc,
    parsed.formula,
    parsed.borders,
    parsed.fmt,
    parsed.hl,
    parsed
  );
  r.pieces[col + 1] = ` ${rebuilt} `;
  const text = r.prefix + r.pieces.join("|");
  return { edits: text === lines[ln2] ? [] : [{ line: ln2, text }], cursorLine: ln2, cursorCh: cursorForCol(text, col) };
}
function planSetColumnWidth(lines, target, width) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  const headerLn = delimIdx > start ? start : ln2;
  const hr = parseRow(lines[headerLn]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return null;
  const parsed = parseCellContent(hr.pieces[col + 1]);
  const w = width == null ? null : String(Math.max(48, Math.min(1200, Math.round(width))));
  if ((parsed.w ?? null) === w) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
  const rebuilt = buildCellContent(
    parsed.inner,
    parsed.bg,
    parsed.fg,
    parsed.calc,
    parsed.formula,
    parsed.borders,
    parsed.fmt,
    parsed.hl,
    { ...parsed, w }
  );
  hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  const text = hr.prefix + hr.pieces.join("|");
  return { edits: [{ line: headerLn, text }], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col) };
}
function planAutoFitColumnWidths(lines, target, widths) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  const hr = parseRow(lines[delimIdx > start ? start : ln2]);
  if (!hr || hr.isDelim) return null;
  const targets = [];
  for (let c = 0; c < Math.min(widths.length, hr.cellCount); c++) {
    if (widths[c] != null) targets.push({ line: ln2, col: c, expect: null });
  }
  if (!targets.length) return null;
  const plan = planMulti(lines, targets, (ls, t2) => planSetColumnWidth(ls, t2, widths[t2.col]));
  return plan && { ...plan, cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
}
var TABLE_FLAGS = ["guides", "striped", "compact", "headerfill", "sticky", "filters"];
function parseTableFlagTag(tag) {
  const out = {};
  for (const tok of tag.split(",")) {
    const s = tok.trim().toLowerCase();
    const off = s.startsWith("no");
    const key = off ? s.slice(2) : s;
    if (TABLE_FLAGS.includes(key)) out[key] = !off;
  }
  return out;
}
var TABLE_ID_RE = /^[A-Za-z_\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff][A-Za-z0-9_\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]{0,39}$/;
function isValidTableId(id) {
  return TABLE_ID_RE.test(id) && !/^[A-Za-z]{1,3}\d+$/.test(id);
}
function tableIdFromTag(tag) {
  if (!tag) return null;
  for (const tok of tag.split(",")) {
    const m = /^\s*id=(.+?)\s*$/.exec(tok);
    if (m && isValidTableId(m[1])) return m[1];
  }
  return null;
}
function foreignTableTokens(tag) {
  if (!tag) return [];
  return tag.split(",").map((t2) => t2.trim()).filter((t2) => {
    if (!t2 || /^id=/.test(t2)) return false;
    const k = t2.toLowerCase().replace(/^no/, "");
    return !TABLE_FLAGS.includes(k);
  });
}
function tableIdAt(lines, start) {
  const hr = parseRow(lines[start] ?? "");
  if (!hr || hr.isDelim) return null;
  for (let c = 0; c < hr.cellCount; c++) {
    const id = tableIdFromTag(parseCellContent(hr.pieces[c + 1]).tbl);
    if (id) return id;
  }
  return null;
}
function listTables(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (!parseRow(lines[i])) {
      i++;
      continue;
    }
    const b = tableBounds(lines, i);
    if (b.delimIdx > b.start) out.push({ ...b, id: tableIdAt(lines, b.start) });
    i = b.end + 1;
  }
  return out;
}
function planSetTableId(lines, target, id) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  if (id != null) {
    if (!isValidTableId(id)) return null;
    if (listTables(lines).some((t2) => t2.start !== start && t2.id === id)) return null;
  }
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  let cell = 0;
  for (let c = 0; c < hr.cellCount; c++) {
    if (parseCellContent(hr.pieces[c + 1]).tbl) {
      cell = c;
      break;
    }
  }
  const parsed = parseCellContent(hr.pieces[cell + 1]);
  const flags = parsed.tbl ? parseTableFlagTag(parsed.tbl) : {};
  const tag = composeTableTag(flags, id, foreignTableTokens(parsed.tbl));
  if ((parsed.tbl ?? null) === tag) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
  const rebuilt = buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, parsed.fmt, parsed.hl, {
    ...parsed,
    tbl: tag
  });
  hr.pieces[cell + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return { edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
}
function composeTableTag(flags, id, foreign) {
  const toks = [];
  if (id) toks.push(`id=${id}`);
  const f = tableFlagTag(flags);
  if (f) toks.push(f);
  toks.push(...foreign);
  return toks.length ? toks.join(",") : null;
}
function tableFlagTag(flags) {
  const toks = [];
  for (const f of TABLE_FLAGS) {
    if (flags[f] === true) toks.push(f);
    else if (flags[f] === false) toks.push("no" + f);
  }
  return toks.length ? toks.join(",") : null;
}
function tableFlagsAt(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return {};
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return {};
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return {};
  for (let c = 0; c < hr.cellCount; c++) {
    const tbl = parseCellContent(hr.pieces[c + 1]).tbl;
    if (tbl) return parseTableFlagTag(tbl);
  }
  return {};
}
function planSetTableFlag(lines, target, flag, value) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  let cell = 0;
  for (let c = 0; c < hr.cellCount; c++) {
    if (parseCellContent(hr.pieces[c + 1]).tbl) {
      cell = c;
      break;
    }
  }
  const parsed = parseCellContent(hr.pieces[cell + 1]);
  const flags = parsed.tbl ? parseTableFlagTag(parsed.tbl) : {};
  if (value == null) delete flags[flag];
  else flags[flag] = value;
  const tag = composeTableTag(flags, tableIdFromTag(parsed.tbl), foreignTableTokens(parsed.tbl));
  if ((parsed.tbl ?? null) === tag) {
    return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
  }
  const rebuilt = buildCellContent(
    parsed.inner,
    parsed.bg,
    parsed.fg,
    parsed.calc,
    parsed.formula,
    parsed.borders,
    parsed.fmt,
    parsed.hl,
    { ...parsed, tbl: tag }
  );
  hr.pieces[cell + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return {
    edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }],
    cursorLine: ln2,
    cursorCh: cursorForCol(lines[ln2], target.col)
  };
}
function planSelectionCalc(lines, targets, fn) {
  if (!targets.length) return null;
  const ln0 = targets[0].line;
  const { end, delimIdx } = tableBounds(lines, ln0);
  if (delimIdx < 0) return null;
  const bodyStart = delimIdx + 1;
  const cells = targets.filter((t2) => t2.line >= bodyStart && t2.line <= end);
  if (!cells.length) return null;
  const grid = tableGrid(lines, ln0);
  if (!grid) return null;
  const r1 = Math.min(...cells.map((t2) => t2.line));
  const r2 = Math.max(...cells.map((t2) => t2.line));
  const c1 = Math.min(...cells.map((t2) => t2.col));
  const c2 = Math.max(...cells.map((t2) => t2.col));
  const emptyAt = (line, col) => {
    const r = parseRow(lines[line]);
    if (!r || r.isDelim || col >= r.cellCount) return false;
    return parseCellContent(r.pieces[col + 1]).inner.trim() === "";
  };
  let result = null;
  for (const t2 of [...cells].sort((a2, b3) => a2.line - b3.line || a2.col - b3.col)) {
    if (emptyAt(t2.line, t2.col)) result = { line: t2.line, col: t2.col };
  }
  if (!result && r2 + 1 <= end && emptyAt(r2 + 1, c2)) result = { line: r2 + 1, col: c2 };
  if (!result) return { edits: [], cursorLine: ln0, cursorCh: 0, formatted: "", count: -1, ref: "" };
  let rr2 = r2;
  let cc2 = c2;
  if (c1 === c2 && result.col === c1 && result.line === r2) rr2 = r2 - 1;
  else if (r1 === r2 && result.line === r1 && result.col === c2) cc2 = c2 - 1;
  if (rr2 < r1 || cc2 < c1) return { edits: [], cursorLine: ln0, cursorCh: 0, formatted: "", count: 0, ref: "" };
  const refOf = (line, col) => `${colLetterOf(col)}${gridRowOf(grid, line) + 1}`;
  const a = refOf(r1, c1);
  const b = refOf(rr2, cc2);
  const range = a === b ? a : `${a}:${b}`;
  let count = 0;
  for (let l = r1; l <= rr2; l++) {
    for (let c = c1; c <= cc2; c++) {
      if (l === result.line && c === result.col) continue;
      if (parseNumeric(grid.rows[gridRowOf(grid, l)]?.[c] ?? "")) count++;
    }
  }
  if (!count) return { edits: [], cursorLine: ln0, cursorCh: 0, formatted: "", count: 0, ref: range };
  const formula = `=${fn.toUpperCase()}(${range})`;
  const base = planSetCellValue(lines, { line: result.line, col: result.col, expect: null }, formula);
  if (!base) return null;
  let formatted = "";
  const edited = base.edits.find((e) => e.line === result.line);
  if (edited) {
    const r = parseRow(edited.text);
    if (r) formatted = parseCellContent(r.pieces[Math.min(result.col, r.cellCount - 1) + 1]).inner;
  }
  return { ...base, formatted, count, ref: range };
}
function seedStep(nums, lone) {
  if (nums.length < 2) return lone;
  return (nums[nums.length - 1] - nums[0]) / (nums.length - 1);
}
var DAY_MS = 864e5;
var dayNumber = (p) => Math.round(Date.UTC(p.y, p.m - 1, p.d) / DAY_MS);
function dateFromDayNumber(n) {
  const d = new Date(n * DAY_MS);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
var lastDayOf = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
var isMonthEnd = (p) => p.d === lastDayOf(p.y, p.m);
function addMonths(p, k, monthEnd) {
  const total = p.y * 12 + (p.m - 1) + Math.round(k);
  const y = Math.floor(total / 12);
  const m = (total % 12 + 12) % 12 + 1;
  const last = lastDayOf(y, m);
  return { y, m, d: monthEnd ? last : Math.min(p.d, last) };
}
function datePatternOf(p, sample) {
  return DATE_PATTERNS.find((id) => formatDateSpec(p, id) === sample.trim()) ?? "mdy";
}
function timePatternOf(t2, sample) {
  return TIME_PATTERNS.find((id) => formatTimeSpec(t2, id) === sample.trim()) ?? "h12";
}
function dateSeries(seed, count) {
  const parts = seed.map(parseDateCell);
  if (parts.some((p) => !p)) return null;
  const ps = parts;
  const last = ps[ps.length - 1];
  const pattern = datePatternOf(last, seed[seed.length - 1]);
  const monthEnd = ps.every(isMonthEnd);
  const gaps = new Set(ps.slice(1).map((p, i) => p.y * 12 + p.m - (ps[i].y * 12 + ps[i].m)));
  const byMonth = ps.length > 1 && (monthEnd || ps.every((p) => p.d === ps[0].d)) && gaps.size === 1 && !gaps.has(0);
  if (byMonth) {
    const step2 = [...gaps][0];
    return Array.from(
      { length: count },
      (_, i) => formatDateSpec(addMonths(last, step2 * (i + 1), monthEnd), pattern)
    );
  }
  const step = seedStep(ps.map(dayNumber), 1);
  const base = dayNumber(last);
  return Array.from({ length: count }, (_, i) => formatDateSpec(dateFromDayNumber(Math.round(base + step * (i + 1))), pattern));
}
function timeSeries(seed, count) {
  const parts = seed.map(parseTimeCell);
  if (parts.some((t2) => !t2)) return null;
  const ts = parts;
  const secs = ts.map((t2) => t2.h * 3600 + t2.min * 60 + (t2.s ?? 0));
  const step = seedStep(secs, 3600);
  const last = ts[ts.length - 1];
  const pattern = timePatternOf(last, seed[seed.length - 1]);
  const base = secs[secs.length - 1];
  return Array.from({ length: count }, (_, i) => {
    const at = (Math.round(base + step * (i + 1)) % 86400 + 86400) % 86400;
    return formatTimeSpec({ h: Math.floor(at / 3600), min: Math.floor(at % 3600 / 60), s: last.s == null ? null : at % 60 }, pattern);
  });
}
function likeNumber(value, sample) {
  const s = sample.trim();
  const pct = /%\s*$/.test(s);
  const paren = /^\(.*\)$/.test(s);
  const currency = s.match(/\p{Sc}{1,3}/u)?.[0] ?? "";
  const digits = s.replace(/[^\d.,]/g, "");
  const dot = digits.lastIndexOf(".");
  const decimals = dot < 0 ? 0 : digits.length - dot - 1;
  const shown = pct ? value * 100 : value;
  const body = currency + Math.abs(shown).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: digits.includes(",")
  }) + (pct ? "%" : "");
  if (shown >= 0) return body;
  return paren ? `(${body})` : `-${body}`;
}
function numberSeries(seed, count) {
  const nums = seed.map(parseNumeric);
  if (nums.some((n) => !n)) return null;
  const vs = nums.map((n) => n.value);
  const step = seedStep(vs, 0);
  const last = vs[vs.length - 1];
  const sample = seed[seed.length - 1];
  return Array.from({ length: count }, (_, i) => likeNumber(last + step * (i + 1), sample));
}
function nameIndex(list2, s) {
  const t2 = s.trim().toLowerCase();
  if (!t2) return -1;
  return list2.findIndex((n) => n.toLowerCase() === t2 || n.slice(0, 3).toLowerCase() === t2);
}
function likeName(full, sample) {
  const s = sample.trim();
  const out = s.length <= 3 ? full.slice(0, 3) : full;
  if (s === s.toUpperCase()) return out.toUpperCase();
  if (s === s.toLowerCase()) return out.toLowerCase();
  return out;
}
function nameSeries(seed, count) {
  for (const list2 of [WEEKDAY_NAMES, MONTH_NAMES]) {
    const idx = seed.map((s) => nameIndex(list2, s));
    if (idx.some((i) => i < 0)) continue;
    const walked = idx.slice();
    for (let i = 1; i < walked.length; i++) {
      while (walked[i] < walked[i - 1]) walked[i] += list2.length;
    }
    const step = Math.round(seedStep(walked, 1)) || 1;
    const last = walked[walked.length - 1];
    const sample = seed[seed.length - 1];
    return Array.from({ length: count }, (_, i) => {
      const at = ((last + step * (i + 1)) % list2.length + list2.length) % list2.length;
      return likeName(list2[at], sample);
    });
  }
  return null;
}
var TAIL_NUM_RE = /^(.*?)(\d+)(\D*)$/;
function textNumberSeries(seed, count) {
  const parts = seed.map((s) => s.match(TAIL_NUM_RE));
  if (parts.some((m) => !m)) return null;
  const ms = parts;
  const lead = ms[0][1];
  const trail = ms[0][3];
  if (ms.some((m) => m[1] !== lead || m[3] !== trail)) return null;
  const nums = ms.map((m) => parseInt(m[2], 10));
  const step = Math.round(seedStep(nums, 1)) || 1;
  const last = nums[nums.length - 1];
  const width = ms[ms.length - 1][2].length;
  const padded = ms[ms.length - 1][2].startsWith("0");
  return Array.from({ length: count }, (_, i) => {
    const n = last + step * (i + 1);
    const digits = padded ? String(Math.abs(n)).padStart(width, "0") : String(Math.abs(n));
    return `${lead}${n < 0 ? "-" : ""}${digits}${trail}`;
  });
}
function cycleSeed(seed, count) {
  return Array.from({ length: count }, (_, i) => seed[i % seed.length]);
}
function fillSeries(seed, count) {
  if (count <= 0) return [];
  const clean = seed.map((s) => s.trim());
  if (!clean.length || clean.every((s) => !s)) return Array.from({ length: count }, () => "");
  return dateSeries(clean, count) ?? timeSeries(clean, count) ?? numberSeries(clean, count) ?? nameSeries(clean, count) ?? textNumberSeries(clean, count) ?? cycleSeed(clean, count);
}
function planFill(lines, targets, dir) {
  if (!targets.length) return null;
  const { start, end, delimIdx } = tableBounds(lines, targets[0].line);
  if (delimIdx < 0) return null;
  const inTable = targets.filter((t2) => t2.line >= start && t2.line <= end && t2.line !== delimIdx);
  if (!inTable.length) return null;
  const r1 = Math.min(...inTable.map((t2) => t2.line));
  const r2 = Math.max(...inTable.map((t2) => t2.line));
  const c1 = Math.min(...inTable.map((t2) => t2.col));
  const c2 = Math.max(...inTable.map((t2) => t2.col));
  const rowLines = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) rowLines.push(i);
  }
  const gridIdx = new Map(rowLines.map((l, k) => [l, k]));
  let srcLine = r1;
  let srcCol = c1;
  let dstLines;
  const dstCols = [];
  if (dir === "down") {
    const span = rowLines.filter((l) => l >= r1 && l <= r2);
    if (span.length > 1) {
      srcLine = span[0];
      dstLines = span.slice(1);
    } else {
      const above = rowLines.filter((l) => l < r1);
      if (!above.length) return null;
      srcLine = above[above.length - 1];
      dstLines = [r1];
    }
    for (let c = c1; c <= c2; c++) dstCols.push(c);
  } else {
    if (c2 > c1) {
      for (let c = c1 + 1; c <= c2; c++) dstCols.push(c);
    } else {
      if (c1 === 0) return null;
      srcCol = c1 - 1;
      dstCols.push(c1);
    }
    dstLines = rowLines.filter((l) => l >= r1 && l <= r2);
  }
  if (!dstLines.length || !dstCols.length) return null;
  const fillCell = (srcPiece, dstPiece, op) => {
    const s = parseCellContent(srcPiece);
    const d = parseCellContent(dstPiece);
    let inner = s.inner;
    let formula = null;
    if (s.formula) formula = shiftFormulaRefs(s.formula, op);
    else if (looksLikeFormula(s.inner)) inner = shiftFormulaRefs(s.inner, op);
    const content = buildCellContent(inner, s.bg, s.fg, s.calc, formula, s.borders, s.fmt, s.hl, d);
    return content ? ` ${content} ` : "   ";
  };
  const edits = [];
  let filled = 0;
  for (const dl of dstLines) {
    const r = parseRow(lines[dl]);
    if (!r) continue;
    for (const dc of dstCols) {
      if (dc >= r.cellCount) continue;
      const sl = dir === "down" ? srcLine : dl;
      const sc = dir === "down" ? dc : srcCol;
      const sr = parseRow(lines[sl]);
      if (!sr || sc >= sr.cellCount) continue;
      const op = dir === "down" ? { axis: "row", kind: "offset", delta: (gridIdx.get(dl) ?? 0) - (gridIdx.get(sl) ?? 0) } : { axis: "col", kind: "offset", delta: dc - sc };
      const before = r.pieces[dc + 1];
      const after = fillCell(sr.pieces[sc + 1], before, op);
      if (after === before) continue;
      r.pieces[dc + 1] = after;
      filled++;
    }
    const text = r.prefix + r.pieces.join("|");
    if (text !== lines[dl]) edits.push({ line: dl, text });
  }
  const last = dstLines[dstLines.length - 1];
  return { edits, cursorLine: last, cursorCh: cursorForCol(lines[last], dstCols[dstCols.length - 1]), filled };
}
function dragFillDrops(lines, seed, dest) {
  if (!seed.length) return [];
  const { start, end, delimIdx } = tableBounds(lines, seed[0].line);
  if (delimIdx < 0) return [];
  const rowLines = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) rowLines.push(i);
  }
  const gridIdx = new Map(rowLines.map((l, k) => [l, k]));
  const inSeed = seed.filter((t2) => gridIdx.has(t2.line));
  if (!inSeed.length || !gridIdx.has(dest.line)) return [];
  const r1 = Math.min(...inSeed.map((t2) => t2.line));
  const r2 = Math.max(...inSeed.map((t2) => t2.line));
  const c1 = Math.min(...inSeed.map((t2) => t2.col));
  const c2 = Math.max(...inSeed.map((t2) => t2.col));
  const seedRows = rowLines.filter((l) => l >= r1 && l <= r2);
  const seedCols = [];
  for (let c = c1; c <= c2; c++) seedCols.push(c);
  let axis;
  let dstRows = [];
  let dstCols = [];
  if (dest.line < r1 || dest.line > r2) {
    axis = "row";
    dstRows = dest.line > r2 ? rowLines.filter((l) => l > r2 && l <= dest.line) : rowLines.filter((l) => l >= dest.line && l < r1).reverse();
    dstCols = seedCols;
  } else if (dest.col < c1 || dest.col > c2) {
    axis = "col";
    dstRows = seedRows;
    if (dest.col > c2) for (let c = c2 + 1; c <= dest.col; c++) dstCols.push(c);
    else for (let c = c1 - 1; c >= dest.col; c--) dstCols.push(c);
  } else {
    return [];
  }
  if (!dstRows.length || !dstCols.length) return [];
  const back = axis === "row" ? dest.line < r1 : dest.col < c1;
  const lanes = axis === "row" ? dstCols : dstRows;
  const drops = [];
  for (const lane of lanes) {
    const along = axis === "row" ? seedRows : seedCols;
    const order = back ? along.slice().reverse() : along;
    const srcCells = order.map(
      (v) => axis === "row" ? { line: v, col: lane } : { line: lane, col: v }
    );
    const pieces = srcCells.map((s) => {
      const r = parseRow(lines[s.line]);
      return r && s.col < r.cellCount ? r.pieces[s.col + 1] : "";
    });
    const parsed = pieces.map(parseCellContent);
    const copying = parsed.some((p) => p.formula || p.calc || looksLikeFormula(p.inner));
    const outs = axis === "row" ? dstRows : dstCols;
    const values = copying ? [] : fillSeries(parsed.map((p) => p.inner), outs.length);
    outs.forEach((v, i) => {
      const at = axis === "row" ? { line: v, col: lane } : { line: lane, col: v };
      const src = copying ? srcCells[i % srcCells.length] : srcCells[srcCells.length - 1];
      const op = axis === "row" ? { axis: "row", kind: "offset", delta: (gridIdx.get(at.line) ?? 0) - (gridIdx.get(src.line) ?? 0) } : { axis: "col", kind: "offset", delta: at.col - src.col };
      drops.push({ ...at, inner: copying ? "" : values[i], src, op });
    });
  }
  return drops;
}
function dragFillPreview(lines, seed, dest) {
  const drop = dragFillDrops(lines, seed, dest).find((d) => d.line === dest.line && d.col === dest.col);
  if (!drop) return null;
  const r = parseRow(lines[drop.src.line]);
  const piece = r && drop.src.col < r.cellCount ? r.pieces[drop.src.col + 1] : "";
  const s = parseCellContent(piece);
  if (s.formula) return shiftFormulaRefs(s.formula, drop.op);
  if (looksLikeFormula(s.inner)) return shiftFormulaRefs(s.inner, drop.op);
  if (s.calc) return s.inner;
  return drop.inner;
}
function planDragFill(lines, seed, dest) {
  const drops = dragFillDrops(lines, seed, dest);
  if (!drops.length) return null;
  const byLine = /* @__PURE__ */ new Map();
  for (const d of drops) byLine.set(d.line, [...byLine.get(d.line) ?? [], d]);
  const edits = [];
  let filled = 0;
  for (const [line, ds] of byLine) {
    const r = parseRow(lines[line]);
    if (!r) continue;
    for (const d of ds) {
      if (d.col >= r.cellCount) continue;
      const sr = parseRow(lines[d.src.line]);
      if (!sr || d.src.col >= sr.cellCount) continue;
      const s = parseCellContent(sr.pieces[d.src.col + 1]);
      const keep = parseCellContent(r.pieces[d.col + 1]);
      let inner = d.inner;
      let formula = null;
      if (s.formula) formula = shiftFormulaRefs(s.formula, d.op);
      else if (looksLikeFormula(s.inner)) inner = shiftFormulaRefs(s.inner, d.op);
      else if (s.calc) inner = s.inner;
      const content = buildCellContent(
        formula || s.calc ? s.inner : inner,
        s.bg,
        s.fg,
        s.calc,
        formula,
        s.borders,
        s.fmt,
        s.hl,
        keep
      );
      const after = content ? ` ${content} ` : "   ";
      if (after === r.pieces[d.col + 1]) continue;
      r.pieces[d.col + 1] = after;
      filled++;
    }
    const text = r.prefix + r.pieces.join("|");
    if (text !== lines[line]) edits.push({ line, text });
  }
  if (!filled) return null;
  const lastLine = drops[drops.length - 1].line;
  return { edits, cursorLine: lastLine, cursorCh: cursorForCol(lines[lastLine], drops[drops.length - 1].col), filled };
}
function planCopyCells(lines, targets, opts = {}) {
  if (!targets.length) return null;
  const { start, end, delimIdx } = tableBounds(lines, targets[0].line);
  if (delimIdx < 0) return null;
  const inTable = targets.filter((t2) => t2.line >= start && t2.line <= end && t2.line !== delimIdx);
  if (!inTable.length) return null;
  const r1 = Math.min(...inTable.map((t2) => t2.line));
  const r2 = Math.max(...inTable.map((t2) => t2.line));
  const c1 = Math.min(...inTable.map((t2) => t2.col));
  const c2 = Math.max(...inTable.map((t2) => t2.col));
  const rowLines = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) rowLines.push(i);
  }
  const hidden = filteredRows(lines, targets[0].line);
  const lineNos = rowLines.filter((l, k) => l >= r1 && l <= r2 && !hidden.has(k));
  if (!lineNos.length) return null;
  const rows = lineNos.map((l) => {
    const r = parseRow(lines[l]);
    return Array.from({ length: c2 - c1 + 1 }, (_, k) => c1 + k < r.cellCount ? r.pieces[c1 + k + 1] : "   ");
  });
  return {
    rows,
    srcRows: lineNos.map((l) => rowLines.indexOf(l)),
    row: rowLines.indexOf(lineNos[0]),
    col: c1,
    refs: opts.cut ? "hold" : "shift",
    cut: !!opts.cut,
    path: opts.path ?? "",
    lineNos
  };
}
function clipToTsv(clip) {
  return clip.rows.map((r) => r.map((p) => cellDisplayText(p).replace(/[\t\r\n]+/g, " ")).join("	")).join("\n");
}
function clipFromText(text) {
  const body = text.replace(/\r\n?/g, "\n").replace(/^\n+|\n+$/g, "");
  if (!body.trim()) return null;
  const cell = csvCell(body).replace(/\n/g, "<br>");
  return {
    rows: [[` ${cell} `]],
    srcRows: [0],
    row: 0,
    col: 0,
    refs: "hold",
    cut: false,
    path: "",
    lineNos: []
  };
}
function clipFromRows(rows) {
  if (!rows.length) return null;
  const width = Math.max(...rows.map((r) => r.length), 1);
  return {
    rows: rows.map((r) => Array.from({ length: width }, (_, i) => ` ${csvCell((r[i] ?? "").trim())} `)),
    srcRows: rows.map((_, i) => i),
    row: 0,
    col: 0,
    refs: "hold",
    cut: false,
    path: "",
    lineNos: []
  };
}
function pasteCell(srcPiece, dstPiece, mode, rowD, colD) {
  const s = parseCellContent(srcPiece);
  const d = parseCellContent(dstPiece);
  const shift = (f) => {
    let out = f;
    if (rowD) out = shiftFormulaRefs(out, { axis: "row", kind: "offset", delta: rowD });
    if (colD) out = shiftFormulaRefs(out, { axis: "col", kind: "offset", delta: colD });
    return out;
  };
  const wrap = (content) => content ? ` ${content} ` : "   ";
  if (mode === "formats") {
    return wrap(buildCellContent(d.inner, s.bg, s.fg, d.calc, d.formula, s.borders, s.fmt, s.hl, d));
  }
  let inner = s.inner;
  let formula = s.formula ? shift(s.formula) : null;
  let calc = s.calc;
  if (mode === "values") {
    formula = null;
    calc = null;
  }
  if (looksLikeFormula(inner)) inner = shift(inner);
  const look = mode === "all" ? s : d;
  return wrap(
    buildCellContent(inner, look.bg, look.fg, calc, formula, look.borders, look.fmt, look.hl, d)
  );
}
function emptiedCell(piece) {
  const p = parseCellContent(piece);
  const content = buildCellContent("", null, null, null, null, null, null, false, p);
  return content ? ` ${content} ` : "   ";
}
function planPasteCells(lines, targets, clip, mode = "all", transpose = false) {
  if (!targets.length || !clip.rows.length) return null;
  const { start, end, delimIdx } = tableBounds(lines, targets[0].line);
  if (delimIdx < 0) return null;
  const inTable = targets.filter((t2) => t2.line >= start && t2.line <= end && t2.line !== delimIdx);
  if (!inTable.length) return null;
  const rowLines = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) rowLines.push(i);
  }
  const top = Math.min(...inTable.map((t2) => t2.line));
  const bottom = Math.max(...inTable.map((t2) => t2.line));
  const left = Math.min(...inTable.map((t2) => t2.col));
  const right = Math.max(...inTable.map((t2) => t2.col));
  const anchorIdx = rowLines.indexOf(top);
  if (anchorIdx < 0) return null;
  const work = /* @__PURE__ */ new Map();
  const rowFor = (line) => {
    const got = work.get(line);
    if (got) return got;
    const r = parseRow(lines[line] ?? "");
    if (!r || r.isDelim) return null;
    work.set(line, r);
    return r;
  };
  const h = clip.rows.length;
  const w = Math.max(...clip.rows.map((r) => r.length), 1);
  const bh = transpose ? w : h;
  const bw = transpose ? h : w;
  const cellAt = (i, j) => {
    const si = transpose ? j : i;
    const sj = transpose ? i : j;
    return {
      piece: clip.rows[si]?.[sj] ?? "   ",
      row: clip.srcRows?.[si] ?? clip.row + si,
      col: clip.col + sj
    };
  };
  const selRows = rowLines.filter((l) => l >= top && l <= bottom).length;
  const selCols = right - left + 1;
  const tall = selRows > bh && selRows % bh === 0 ? selRows / bh : 1;
  const wide = selCols > bw && selCols % bw === 0 ? selCols / bw : 1;
  const needRows = bh * tall;
  const needCols = bw * wide;
  let cleared = 0;
  if (clip.cut && clip.lineNos.length === clip.rows.length) {
    const intact = clip.lineNos.every((ln2, i) => {
      const r = parseRow(lines[ln2] ?? "");
      if (!r || r.isDelim) return false;
      return clip.rows[i].every((piece, j) => clip.col + j < r.cellCount && r.pieces[clip.col + j + 1] === piece);
    });
    if (intact) {
      clip.lineNos.forEach((ln2, i) => {
        const r = rowFor(ln2);
        if (!r) return;
        clip.rows[i].forEach((piece, j) => {
          const c = clip.col + j + 1;
          const next = emptiedCell(piece);
          if (r.pieces[c] === next) return;
          r.pieces[c] = next;
          cleared++;
        });
      });
    }
  }
  const width = parseRow(lines[delimIdx])?.cellCount ?? 0;
  const prefix = parseRow(lines[start])?.prefix ?? "";
  const dsts = [];
  for (let k = 0; k < needRows; k++) {
    const idx = anchorIdx + k;
    if (idx < rowLines.length) {
      const r = rowFor(rowLines[idx]);
      if (!r) return null;
      dsts.push({ line: rowLines[idx], row: r, insert: false });
    } else {
      const r = parseRow(emptyRow(prefix, width));
      if (!r) return null;
      dsts.push({ line: end + 1, row: r, insert: true });
    }
  }
  const added = dsts.filter((d) => d.insert).length;
  let pasted = 0;
  let clamped = 0;
  for (let k = 0; k < needRows; k++) {
    const d = dsts[k];
    for (let n = 0; n < needCols; n++) {
      const dc = left + n;
      if (dc >= d.row.cellCount) {
        clamped++;
        continue;
      }
      const src = cellAt(k % bh, n % bw);
      const rowD = clip.refs === "shift" ? anchorIdx + k - src.row : 0;
      const colD = clip.refs === "shift" ? dc - src.col : 0;
      const before = d.row.pieces[dc + 1];
      const after = pasteCell(src.piece, before, mode, rowD, colD);
      if (after === before) continue;
      d.row.pieces[dc + 1] = after;
      pasted++;
    }
  }
  const edits = [];
  for (const [line, r] of [...work].sort((a, b) => a[0] - b[0])) {
    const text = r.prefix + r.pieces.join("|");
    if (text !== lines[line]) edits.push({ line, text });
  }
  for (const d of dsts) {
    if (d.insert) edits.push({ line: d.line, text: d.row.prefix + d.row.pieces.join("|"), kind: "insert" });
  }
  if (!edits.length) return null;
  const last = dsts[dsts.length - 1];
  const lastText = last.insert ? last.row.prefix + last.row.pieces.join("|") : lines[last.line] ?? "";
  return {
    edits,
    cursorLine: last.line,
    cursorCh: cursorForCol(lastText, Math.min(left + needCols - 1, last.row.cellCount - 1)),
    pasted,
    clamped,
    added,
    cleared
  };
}
function applyTo(lines, plan) {
  if (!plan) return lines;
  const out = lines.slice();
  let off = 0;
  for (const e of [...plan.edits].sort((a, b) => a.line - b.line)) {
    const idx = e.line + off;
    if (e.kind === "insert") {
      out.splice(Math.max(0, Math.min(idx, out.length)), 0, e.text);
      off++;
    } else if (e.kind === "delete") {
      if (idx >= 0 && idx < out.length) {
        out.splice(idx, 1);
        off--;
      }
    } else if (idx >= 0 && idx < out.length) {
      out[idx] = e.text;
    }
  }
  return out;
}
function planReplaceTable(lines, start, end, fresh, cursorLine, cursorCh) {
  const edits = [];
  const oldCount = end - start + 1;
  const common = Math.min(oldCount, fresh.length);
  for (let i = 0; i < common; i++) {
    if (fresh[i] !== lines[start + i]) edits.push({ line: start + i, text: fresh[i] });
  }
  for (let i = common; i < fresh.length; i++) edits.push({ line: end + 1, text: fresh[i], kind: "insert" });
  for (let i = start + common; i <= end; i++) edits.push({ line: i, text: "", kind: "delete" });
  return { edits, cursorLine, cursorCh };
}
function bodyOf(lines, start, end, delimIdx) {
  const out = [];
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (r && !r.isDelim) out.push({ line: i, row: r });
  }
  return out;
}
function planRemoveDuplicates(lines, target, cols) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const body = bodyOf(lines, start, end, delimIdx);
  if (!body.length) return null;
  const seen = /* @__PURE__ */ new Set();
  const drop = [];
  for (const { line, row } of body) {
    const use = cols && cols.length ? cols : Array.from({ length: row.cellCount }, (_, i) => i);
    const key = use.map((c) => c < row.cellCount ? normalizeText(parseCellContent(row.pieces[c + 1]).inner).trim().toLowerCase() : "").join("\0");
    if (seen.has(key)) drop.push(line);
    else seen.add(key);
  }
  if (!drop.length) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col), removed: 0 };
  let work = lines;
  for (const line of [...drop].sort((a, b) => b - a)) {
    work = applyTo(work, planDeleteRow(work, { line, col: 0, expect: null }));
  }
  const fresh = work.slice(start, end + 1 - drop.length);
  const plan = planReplaceTable(lines, start, end, fresh, start, 2);
  return { ...plan, removed: drop.length };
}
function planTranspose(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  const grid = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    grid.push(
      Array.from({ length: r.cellCount }, (_, c) => {
        const p = parseCellContent(r.pieces[c + 1]);
        const content = buildCellContent(p.inner, p.bg, p.fg, null, null, p.borders, p.fmt, p.hl);
        return content || p.inner;
      })
    );
  }
  if (grid.length < 2) return null;
  const width = Math.max(...grid.map((g) => g.length));
  const fresh = [];
  for (let c = 0; c < width; c++) {
    const row = grid.map((g) => g[c] ?? "");
    fresh.push(hr.prefix + "| " + row.map((v) => v.trim()).join(" | ") + " |");
    if (c === 0) fresh.push(hr.prefix + "|" + Array(grid.length).fill(" --- ").join("|") + "|");
  }
  return { ...planReplaceTable(lines, start, end, fresh, start, 2), rows: width };
}
function planTextToColumns(lines, target, delim) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  if (!delim) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const body = bodyOf(lines, start, end, delimIdx);
  const parts = body.map(
    ({ row }) => col < row.cellCount ? parseCellContent(row.pieces[col + 1]).inner.split(delim).map((s) => s.trim()) : [""]
  );
  const widest = Math.max(1, ...parts.map((p) => p.length));
  if (widest < 2) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], col), added: 0, split: 0 };
  let work = lines;
  for (let i = 0; i < widest - 1; i++) {
    work = applyTo(work, planInsertColumn(work, { line: ln2, col, expect: null }, "right"));
  }
  const b22 = tableBounds(work, ln2);
  let split = 0;
  for (let i = 0; i < body.length; i++) {
    const line = b22.delimIdx + 1 + i;
    const r = parseRow(work[line]);
    if (!r) continue;
    for (let k = 0; k < widest; k++) {
      const at = col + k;
      if (at >= r.cellCount) continue;
      const piece = parts[i][k] ?? "";
      const p = parseCellContent(r.pieces[at + 1]);
      const content = k === 0 ? buildCellContent(piece, p.bg, p.fg, null, null, p.borders, p.fmt, p.hl, p) : piece;
      r.pieces[at + 1] = content ? ` ${content} ` : "   ";
    }
    work[line] = r.prefix + r.pieces.join("|");
    if (parts[i].length > 1) split++;
  }
  const fresh = work.slice(b22.start, b22.end + 1);
  return { ...planReplaceTable(lines, start, end, fresh, ln2, 2), added: widest - 1, split };
}
function planFindReplace(lines, target, find, replace, opts = {}) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null || !find) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0) return null;
  const edits = [];
  let hits = 0;
  const needle = opts.matchCase ? find : find.toLowerCase();
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    let changed = false;
    for (let c = 0; c < r.cellCount; c++) {
      const p = parseCellContent(r.pieces[c + 1]);
      if (p.formula) continue;
      const hay = opts.matchCase ? p.inner : p.inner.toLowerCase();
      let next;
      if (opts.wholeCell) {
        if (hay.trim() !== needle.trim()) continue;
        next = replace;
      } else {
        if (!hay.includes(needle)) continue;
        next = replaceAll(p.inner, find, replace, !opts.matchCase);
      }
      if (next === p.inner) continue;
      const content = buildCellContent(next, p.bg, p.fg, p.calc, null, p.borders, p.fmt, p.hl, p);
      r.pieces[c + 1] = content ? ` ${content} ` : "   ";
      changed = true;
      hits++;
    }
    if (changed) edits.push({ line: i, text: r.prefix + r.pieces.join("|") });
  }
  return { edits, cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col), hits };
}
function replaceAll(hay, find, replace, fold) {
  const h = fold ? hay.toLowerCase() : hay;
  const n = fold ? find.toLowerCase() : find;
  let out = "";
  let i = 0;
  while (i < hay.length) {
    const at = h.indexOf(n, i);
    if (at < 0) {
      out += hay.slice(i);
      break;
    }
    out += hay.slice(i, at) + replace;
    i = at + n.length;
  }
  return out;
}
var SUMMARY_LABEL = {
  sum: "Sum",
  count: "Count",
  avg: "Average",
  min: "Min",
  max: "Max"
};
function aggregate(values, fn) {
  if (fn === "count") return String(values.filter((v) => v.trim() !== "").length);
  const nums = values.map(parseNumeric).filter((n) => !!n);
  if (!nums.length) return "";
  let decimals = 0;
  for (const n of nums) decimals = Math.max(decimals, n.decimals);
  decimals = Math.min(decimals, 4);
  const currency = nums.every((n) => n.currency && n.currency === nums[0].currency) ? nums[0].currency : "";
  const fmt2 = (v, dec) => (v < 0 ? "-" : "") + currency + Math.abs(v).toFixed(dec);
  const vals = nums.map((n) => n.value);
  if (fn === "min") return fmt2(Math.min(...vals), decimals);
  if (fn === "max") return fmt2(Math.max(...vals), decimals);
  const total = vals.reduce((a, b) => a + b, 0);
  if (fn === "sum") return fmt2(total, decimals);
  return fmt2(total / vals.length, Math.min(4, Math.max(decimals, 2)));
}
function summarizeRows(rows, groupCol, valueCol, fn) {
  const order = [];
  const buckets = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const key = normalizeText(r[groupCol] ?? "").trim();
    if (!buckets.has(key)) {
      buckets.set(key, []);
      order.push(key);
    }
    buckets.get(key).push(r[valueCol] ?? "");
  }
  return order.map((label) => ({ label, value: aggregate(buckets.get(label), fn) }));
}
function planSummarize(lines, target, groupCol, valueCol, fn) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  if (groupCol >= hr.cellCount || valueCol >= hr.cellCount) return null;
  const body = [];
  for (let i = delimIdx + 1; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    body.push(Array.from({ length: r.cellCount }, (_, c) => parseCellContent(r.pieces[c + 1]).inner));
  }
  const groups = summarizeRows(body, groupCol, valueCol, fn);
  if (!groups.length) return null;
  const head = (c) => normalizeText(parseCellContent(hr.pieces[c + 1]).inner).trim() || colLetterOf(c);
  const title = `${SUMMARY_LABEL[fn]} of ${head(valueCol)}`;
  const total = aggregate(
    body.map((r) => r[valueCol] ?? ""),
    fn
  );
  const out = [
    "",
    `| ${csvCell(head(groupCol))} | ${csvCell(title)} |`,
    "| --- | ---: |",
    ...groups.map((g) => `| ${csvCell(g.label || "(blank)")} | ${csvCell(g.value)} |`),
    `| **Total** | ${csvCell(total)} |`
  ];
  return {
    edits: out.map((text) => ({ line: end + 1, text, kind: "insert" })),
    cursorLine: end + 2,
    cursorCh: 2,
    groups: groups.length
  };
}
function planPrettify(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx < 0) return null;
  const dr = parseRow(lines[delimIdx]);
  const aligns = [];
  for (let c = 0; c < dr.cellCount; c++) {
    const p = dr.pieces[c + 1].trim();
    const l = p.startsWith(":");
    const r = p.endsWith(":");
    aligns.push(l && r ? "center" : r ? "right" : l ? "left" : "none");
  }
  const widths = [];
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r || r.isDelim) continue;
    for (let c = 0; c < r.cellCount; c++) {
      widths[c] = Math.max(widths[c] ?? 3, r.pieces[c + 1].trim().length, 3);
    }
  }
  if (!widths.length) return null;
  const edits = [];
  let rows = 0;
  for (let i = start; i <= end; i++) {
    const r = parseRow(lines[i]);
    if (!r) continue;
    const cells = [];
    for (let c = 0; c < widths.length; c++) {
      const w = widths[c];
      const a = aligns[c] ?? "none";
      if (r.isDelim) {
        let bar = "-".repeat(w);
        if (a === "left") bar = ":" + "-".repeat(Math.max(1, w - 1));
        else if (a === "right") bar = "-".repeat(Math.max(1, w - 1)) + ":";
        else if (a === "center") bar = ":" + "-".repeat(Math.max(1, w - 2)) + ":";
        cells.push(` ${bar} `);
      } else {
        const content = c < r.cellCount ? r.pieces[c + 1].trim() : "";
        const pad = Math.max(0, w - content.length);
        if (a === "right") cells.push(` ${" ".repeat(pad)}${content} `);
        else if (a === "center") {
          cells.push(` ${" ".repeat(Math.floor(pad / 2))}${content}${" ".repeat(Math.ceil(pad / 2))} `);
        } else cells.push(` ${content}${" ".repeat(pad)} `);
      }
    }
    const text = r.prefix + "|" + cells.join("|") + "|";
    if (text !== lines[i]) {
      edits.push({ line: i, text });
      rows++;
    }
  }
  return { edits, cursorLine: ln2, cursorCh: 2, rows };
}
function mergeForSave(ours, baseline, disk) {
  const out = { ...ours };
  if (!disk) return out;
  for (const k of Object.keys(ours)) {
    if (!(k in disk)) continue;
    const o = ours[k];
    const b = baseline[k];
    const d = disk[k];
    if (isRecord(o) && isRecord(b) && isRecord(d)) {
      out[k] = mergeEntries(o, b, d);
      continue;
    }
    const changedByUs = JSON.stringify(o) !== JSON.stringify(b);
    if (!changedByUs) out[k] = d;
  }
  return out;
}
function isRecord(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function mergeEntries(ours, baseline, disk) {
  const out = {};
  for (const k of Object.keys(disk)) {
    const removedByUs = k in baseline && !(k in ours);
    if (!removedByUs) out[k] = disk[k];
  }
  for (const k of Object.keys(ours)) {
    const changedByUs = JSON.stringify(ours[k]) !== JSON.stringify(baseline[k]);
    if (changedByUs || !(k in disk)) out[k] = ours[k];
  }
  return out;
}
function scopeTargets(lines, target, scope) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return [];
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim) return [];
  if (scope === "cell") return [{ line: ln2, col: target.col, expect: null }];
  if (scope === "row") return Array.from({ length: r.cellCount }, (_, c) => ({ line: ln2, col: c, expect: null }));
  const { start, end, delimIdx } = tableBounds(lines, ln2);
  const out = [];
  for (let i = scope === "table" ? start : delimIdx + 1; i <= end; i++) {
    const row = parseRow(lines[i]);
    if (!row || row.isDelim) continue;
    if (scope === "column") {
      if (target.col < row.cellCount) out.push({ line: i, col: target.col, expect: null });
    } else for (let c = 0; c < row.cellCount; c++) out.push({ line: i, col: c, expect: null });
  }
  return out;
}
function rewriteCell(lines, t2, fn) {
  const ln2 = locateLine(lines, t2);
  if (ln2 == null) return null;
  const r = parseRow(lines[ln2]);
  if (!r || r.isDelim || t2.col >= r.cellCount) return null;
  const p = parseCellContent(r.pieces[t2.col + 1]);
  const next = fn(p);
  if (next == null) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], t2.col) };
  r.pieces[t2.col + 1] = next ? ` ${next} ` : "   ";
  const text = r.prefix + r.pieces.join("|");
  return { edits: text === lines[ln2] ? [] : [{ line: ln2, text }], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], t2.col) };
}
function planCellCss(lines, target, props, scope) {
  const targets = scopeTargets(lines, target, scope);
  if (!targets.length) return null;
  return planMulti(
    lines,
    targets,
    (ls, t2) => rewriteCell(ls, t2, (p) => {
      let css = p.css;
      for (const [k, v] of Object.entries(props)) css = withCssProp(css, k, v);
      if ((css ?? null) === (p.css ?? null)) return null;
      return buildCellContent(p.inner, p.bg, p.fg, p.calc, p.formula, p.borders, p.fmt, p.hl, { ...p, css });
    })
  );
}
function planClearFormats(lines, target, scope) {
  const targets = scopeTargets(lines, target, scope);
  if (!targets.length) return null;
  return planMulti(
    lines,
    targets,
    (ls, t2) => rewriteCell(ls, t2, (p) => {
      const em = splitEmphasis(p.inner);
      const inner = em.core;
      if (!p.bg && !p.fg && !p.borders && !p.fmt && !p.css && !p.hl && inner === p.inner) return null;
      return buildCellContent(inner, null, null, p.calc, p.formula, null, null, false, { ...p, css: null });
    })
  );
}
function selectionStatsFull(lines, targets) {
  let count = 0;
  const nums = [];
  for (const t2 of targets) {
    const r = parseRow(lines[t2.line] ?? "");
    if (!r || r.isDelim || t2.col >= r.cellCount) continue;
    const inner = parseCellContent(r.pieces[t2.col + 1]).inner;
    if (normalizeText(inner).trim() || /^\s*\[( |x|X)\]/.test(inner)) count++;
    const n = parseNumeric(inner);
    if (n) nums.push(n.value);
  }
  const sum = nums.reduce((a, b) => a + b, 0);
  return {
    cells: targets.length,
    count,
    numeric: nums.length,
    sum,
    avg: nums.length ? sum / nums.length : null,
    min: nums.length ? Math.min(...nums) : null,
    max: nums.length ? Math.max(...nums) : null
  };
}
function tableViewFromTag(tag) {
  const view = { freeze: 0, hide: [] };
  for (const tok of (tag ?? "").split(",").map((s) => s.trim())) {
    const f = /^freeze=(\d)$/.exec(tok);
    if (f) view.freeze = Math.min(5, +f[1]);
    const h = /^hide=([A-Z.]+)$/.exec(tok);
    if (h) view.hide = [...new Set(h[1].split(".").filter(Boolean).map((l) => colIndexOf(l)))].filter((c) => c >= 0).sort((a, b) => a - b);
  }
  return view;
}
function tableViewAt(lines, start) {
  const hr = parseRow(lines[start] ?? "");
  if (!hr || hr.isDelim) return { freeze: 0, hide: [] };
  for (let c = 0; c < hr.cellCount; c++) {
    const tbl = parseCellContent(hr.pieces[c + 1]).tbl;
    if (tbl) return tableViewFromTag(tbl);
  }
  return { freeze: 0, hide: [] };
}
function planSetTableView(lines, target, next) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim) return null;
  let cell = 0;
  for (let c = 0; c < hr.cellCount; c++) {
    if (parseCellContent(hr.pieces[c + 1]).tbl) {
      cell = c;
      break;
    }
  }
  const parsed = parseCellContent(hr.pieces[cell + 1]);
  const cur = tableViewFromTag(parsed.tbl);
  const view = { freeze: next.freeze ?? cur.freeze, hide: next.hide ?? cur.hide };
  const hide = [...new Set(view.hide)].filter((c) => c >= 0 && c < hr.cellCount).sort((a, b) => a - b);
  if (hide.length >= hr.cellCount) return null;
  const foreign = foreignTableTokens(parsed.tbl).filter((t2) => !/^(freeze|hide)=/.test(t2));
  if (view.freeze > 0) foreign.push(`freeze=${Math.min(5, view.freeze)}`);
  if (hide.length) foreign.push(`hide=${hide.map((c) => colLetterOf(c)).join(".")}`);
  const flags = parsed.tbl ? parseTableFlagTag(parsed.tbl) : {};
  const tag = composeTableTag(flags, tableIdFromTag(parsed.tbl), foreign);
  if ((parsed.tbl ?? null) === tag) return { edits: [], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
  const rebuilt = buildCellContent(parsed.inner, parsed.bg, parsed.fg, parsed.calc, parsed.formula, parsed.borders, parsed.fmt, parsed.hl, {
    ...parsed,
    tbl: tag
  });
  hr.pieces[cell + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return { edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }], cursorLine: ln2, cursorCh: cursorForCol(lines[ln2], target.col) };
}

// src/enhanced/validation.ts
var PREFIX = "val:";
function encodeValidation(spec) {
  const clean = { type: spec.type };
  for (const k of ["min", "max", "minLen", "maxLen", "required", "formula", "message"]) {
    const v = spec[k];
    if (v !== void 0 && v !== "" && v !== false && v !== null) clean[k] = v;
  }
  return `${PREFIX}${encodeURIComponent(JSON.stringify(clean))}:-:-`;
}
function decodeValidation(ruleTag) {
  if (!ruleTag) return null;
  for (const part of ruleTag.split(";")) {
    const p = part.trim();
    if (!p.startsWith(PREFIX)) continue;
    const body = p.slice(PREFIX.length).split(":")[0];
    try {
      const raw = JSON.parse(decodeURIComponent(body));
      const types = ["any", "int", "dec", "date", "list", "check", "text"];
      if (!raw || typeof raw !== "object" || !types.includes(raw.type)) return null;
      const spec = { type: raw.type };
      if (typeof raw.min === "string") spec.min = raw.min;
      if (typeof raw.max === "string") spec.max = raw.max;
      if (typeof raw.minLen === "number") spec.minLen = raw.minLen;
      if (typeof raw.maxLen === "number") spec.maxLen = raw.maxLen;
      if (raw.required === true) spec.required = true;
      if (typeof raw.formula === "string") spec.formula = raw.formula;
      if (typeof raw.message === "string") spec.message = raw.message;
      return spec;
    } catch {
      return null;
    }
  }
  return null;
}
function withValidation(ruleTag, spec) {
  const parts = (ruleTag ?? "").split(";").map((p) => p.trim()).filter((p) => p && !p.startsWith(PREFIX));
  if (spec) parts.push(encodeValidation(spec));
  return parts.length ? parts.join(";") : null;
}
function plain(inner) {
  return normalizeText(inner).replace(/[*_~`]/g, "").trim();
}
function validateValue(inner, spec, list2 = [], evalCustom) {
  const text = plain(inner);
  const own = (fallback) => ({ message: spec.message || fallback });
  if (!text) return spec.required ? own(t("v.required")) : null;
  switch (spec.type) {
    case "int":
    case "dec": {
      const n = parseNumeric(inner);
      if (!n) return own(t("v.not_number"));
      if (spec.type === "int" && !Number.isInteger(Math.round(n.value * 1e9) / 1e9)) return own(t("v.not_integer"));
      const lo = spec.min != null && spec.min !== "" ? parseNumeric(spec.min)?.value : void 0;
      const hi = spec.max != null && spec.max !== "" ? parseNumeric(spec.max)?.value : void 0;
      if (lo != null && hi != null && (n.value < lo || n.value > hi)) return own(t("v.between", spec.min, spec.max));
      if (lo != null && n.value < lo) return own(t("v.min", spec.min));
      if (hi != null && n.value > hi) return own(t("v.max", spec.max));
      break;
    }
    case "date": {
      const d = parseDateCell(text);
      if (!d) return own(t("v.not_date"));
      const key = d.y * 1e4 + d.m * 100 + d.d;
      const lo = spec.min ? parseDateCell(spec.min) : null;
      const hi = spec.max ? parseDateCell(spec.max) : null;
      if (lo && key < lo.y * 1e4 + lo.m * 100 + lo.d) return own(t("v.date_min", spec.min));
      if (hi && key > hi.y * 1e4 + hi.m * 100 + hi.d) return own(t("v.date_max", spec.max));
      break;
    }
    case "list": {
      if (list2.length && !list2.some((v) => v.toLowerCase() === text.toLowerCase())) return own(t("v.not_in_list", list2.join(", ")));
      break;
    }
    case "check": {
      if (!CHECKBOX_RE.test(normalizeTextKeepBox(inner))) return own(t("v.not_checkbox"));
      break;
    }
    default:
      break;
  }
  const len = [...text].length;
  if (spec.minLen != null && len < spec.minLen) return own(t("v.min_len", spec.minLen));
  if (spec.maxLen != null && len > spec.maxLen) return own(t("v.max_len", spec.maxLen));
  if (spec.formula && evalCustom) {
    const ok = evalCustom(spec.formula);
    if (ok === false) return own(t("v.custom"));
  }
  return null;
}
function normalizeTextKeepBox(inner) {
  return inner.replace(/<[^>]*>/g, "").trim();
}
function columnValidation(lines, start, col) {
  const hr = parseRow(lines[start] ?? "");
  if (!hr || hr.isDelim || col >= hr.cellCount) return { spec: null, list: [] };
  const hp = parseCellContent(hr.pieces[col + 1]);
  return { spec: decodeValidation(hp.rule), list: listValues(hp.list) };
}
function validateCell(lines, line, col, candidate) {
  const { start, delimIdx } = tableBounds(lines, line);
  if (delimIdx < 0 || line <= delimIdx) return null;
  const { spec, list: list2 } = columnValidation(lines, start, col);
  if (!spec) return null;
  const r = parseRow(lines[line]);
  if (!r || r.isDelim || col >= r.cellCount) return null;
  const inner = candidate ?? parseCellContent(r.pieces[col + 1]).inner;
  return validateValue(inner, spec, list2, (formula) => {
    const g = tableGrid(lines, line);
    if (!g) return null;
    const gr = gridRowOf(g, line);
    const rows = g.rows.map((row) => row.slice());
    if (candidate != null) rows[gr][col] = candidate;
    const f = shiftFormulaRefs(formula, { axis: "row", kind: "offset", delta: gr - 1 });
    try {
      const v = evalFormula(f, rows, -1, -1, void 0, docFormulaContext(lines, line));
      return typeof v === "number" ? v !== 0 : v !== "" && v !== "0";
    } catch {
      return false;
    }
  });
}
function tableViolations(lines, line) {
  const { start, end, delimIdx } = tableBounds(lines, line);
  if (delimIdx < 0) return [];
  const hr = parseRow(lines[start]);
  if (!hr) return [];
  const out = [];
  const cols = [];
  for (let c = 0; c < hr.cellCount; c++) if (decodeValidation(parseCellContent(hr.pieces[c + 1]).rule)) cols.push(c);
  if (!cols.length) return out;
  for (let li = delimIdx + 1; li <= end; li++) {
    for (const c of cols) {
      const v = validateCell(lines, li, c);
      if (v) out.push({ line: li, col: c, message: v.message });
    }
  }
  return out;
}
function planSetValidation(lines, target, spec) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const anchor = parseRow(lines[ln2]);
  if (!anchor) return null;
  const col = Math.min(target.col, anchor.cellCount - 1);
  const { start, delimIdx } = tableBounds(lines, ln2);
  if (delimIdx <= start) return null;
  const hr = parseRow(lines[start]);
  if (!hr || hr.isDelim || col >= hr.cellCount) return null;
  const hp = parseCellContent(hr.pieces[col + 1]);
  const tag = withValidation(hp.rule, spec);
  if ((hp.rule ?? null) === tag) return { edits: [], cursorLine: ln2, cursorCh: 0 };
  const rebuilt = buildCellContent(hp.inner, hp.bg, hp.fg, hp.calc, hp.formula, hp.borders, hp.fmt, hp.hl, { ...hp, rule: tag });
  hr.pieces[col + 1] = rebuilt ? ` ${rebuilt} ` : "   ";
  return { edits: [{ line: start, text: hr.prefix + hr.pieces.join("|") }], cursorLine: ln2, cursorCh: 0 };
}
function validationAt(lines, target) {
  const ln2 = locateLine(lines, target);
  if (ln2 == null) return null;
  const { start } = tableBounds(lines, ln2);
  return columnValidation(lines, start, target.col).spec;
}

// src/chart/spec.ts
var CHART_TYPES = [
  "bar",
  "hbar",
  "stacked",
  "line",
  "scatter",
  "pie",
  "donut",
  "area",
  "histogram",
  "box",
  "radar",
  "combo",
  "pareto"
];
var DEFAULT_SPEC = {
  type: "bar",
  table: "",
  x: "A",
  y: ["B"],
  y2: [],
  lines: [],
  title: "",
  xTitle: "",
  yTitle: "",
  y2Title: "",
  yUnit: "",
  yMin: null,
  yMax: null,
  xMin: null,
  xMax: null,
  logY: false,
  logX: false,
  legend: "bottom",
  colors: [],
  lineStyle: "solid",
  markers: true,
  trend: "none",
  refLines: [],
  bins: 0,
  skipLast: 0,
  width: 640,
  height: 360,
  extra: []
};
var DEFAULT_COLORS = [
  "#4C78A8",
  "#F58518",
  "#54A24B",
  "#E45756",
  "#72B7B2",
  "#B279A2",
  "#EECA3B",
  "#9D755D",
  "#FF9DA6",
  "#BAB0AC"
];
var list = (v) => v.split(",").map((s) => s.trim()).filter(Boolean);
var num = (v) => {
  if (!v.trim()) return null;
  const n = Number(v.trim());
  return isFinite(n) ? n : null;
};
var bool = (v) => /^(true|yes|on|1|はい)$/i.test(v.trim());
function parseRefLines(v) {
  const out = [];
  for (const part of v.split(",")) {
    const m = /^\s*(?:(x|y)\s*:)?\s*([^=]*?)\s*=\s*(-?[\d.]+(?:e[+-]?\d+)?)\s*(?::\s*(#[0-9a-fA-F]{3,8}))?\s*$/i.exec(part);
    if (!m) continue;
    const value = Number(m[3]);
    if (!isFinite(value)) continue;
    const line = { label: m[2] || String(value), value };
    if (m[4]) line.color = m[4];
    if (m[1]?.toLowerCase() === "x") line.axis = "x";
    out.push(line);
  }
  return out;
}
function formatRefLines(r) {
  return r.map((l) => `${l.axis === "x" ? "x:" : ""}${l.label}=${l.value}${l.color ? ":" + l.color : ""}`).join(", ");
}
function parseChartSpec(src) {
  const spec = { ...DEFAULT_SPEC, y: [], y2: [], lines: [], colors: [], refLines: [], extra: [] };
  let sawY = false;
  for (const raw of src.split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, "").trim();
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim().toLowerCase();
    const v = line.slice(i + 1).trim();
    switch (key) {
      case "type":
        spec.type = CHART_TYPES.includes(v) ? v : "bar";
        break;
      case "table":
        spec.table = v;
        break;
      case "x":
        spec.x = v;
        break;
      case "y":
      case "series":
        spec.y = list(v);
        sawY = true;
        break;
      case "y2":
        spec.y2 = list(v);
        break;
      case "lines":
        spec.lines = list(v);
        break;
      case "title":
        spec.title = v;
        break;
      case "xtitle":
        spec.xTitle = v;
        break;
      case "ytitle":
        spec.yTitle = v;
        break;
      case "y2title":
        spec.y2Title = v;
        break;
      case "yunit":
        spec.yUnit = v;
        break;
      case "ymin":
        spec.yMin = num(v);
        break;
      case "ymax":
        spec.yMax = num(v);
        break;
      case "xmin":
        spec.xMin = num(v);
        break;
      case "xmax":
        spec.xMax = num(v);
        break;
      case "logy":
        spec.logY = bool(v);
        break;
      case "logx":
        spec.logX = bool(v);
        break;
      case "legend":
        spec.legend = ["top", "bottom", "right", "none"].includes(v) ? v : "bottom";
        break;
      case "colors":
        spec.colors = list(v).filter((c) => /^#[0-9a-fA-F]{3,8}$/.test(c));
        break;
      case "linestyle":
        spec.lineStyle = v === "dashed" || v === "dotted" ? v : "solid";
        break;
      case "markers":
        spec.markers = bool(v);
        break;
      case "trend":
        spec.trend = ["none", "linear", "poly2", "exp", "log", "movavg"].includes(v) ? v : "none";
        break;
      case "ref":
      case "reflines":
        spec.refLines = parseRefLines(v);
        break;
      case "bins":
        spec.bins = Math.max(0, Math.min(200, Math.round(num(v) ?? 0)));
        break;
      case "skiplast":
        spec.skipLast = Math.max(0, Math.min(100, Math.round(num(v) ?? 0)));
        break;
      case "width":
        spec.width = Math.max(200, Math.min(2e3, Math.round(num(v) ?? 640)));
        break;
      case "height":
        spec.height = Math.max(150, Math.min(1500, Math.round(num(v) ?? 360)));
        break;
      default:
        spec.extra.push([key, v]);
    }
  }
  if (!sawY) spec.y = ["B"];
  return spec;
}
function formatChartSpec(spec) {
  const d = DEFAULT_SPEC;
  const out = [`type: ${spec.type}`, `table: ${spec.table}`];
  const add = (k, v, def) => {
    if (v !== def) out.push(`${k}: ${v}`);
  };
  add("x", spec.x, d.x);
  out.push(`y: ${spec.y.join(", ")}`);
  add("y2", spec.y2.join(", "), "");
  add("lines", spec.lines.join(", "), "");
  add("title", spec.title, "");
  add("xTitle", spec.xTitle, "");
  add("yTitle", spec.yTitle, "");
  add("y2Title", spec.y2Title, "");
  add("yUnit", spec.yUnit, "");
  add("yMin", spec.yMin == null ? "" : String(spec.yMin), "");
  add("yMax", spec.yMax == null ? "" : String(spec.yMax), "");
  add("xMin", spec.xMin == null ? "" : String(spec.xMin), "");
  add("xMax", spec.xMax == null ? "" : String(spec.xMax), "");
  add("logY", String(spec.logY), "false");
  add("logX", String(spec.logX), "false");
  add("legend", spec.legend, d.legend);
  add("colors", spec.colors.join(", "), "");
  add("lineStyle", spec.lineStyle, d.lineStyle);
  add("markers", String(spec.markers), String(d.markers));
  add("trend", spec.trend, d.trend);
  add("ref", formatRefLines(spec.refLines), "");
  add("bins", String(spec.bins), "0");
  add("skipLast", String(spec.skipLast), "0");
  add("width", String(spec.width), String(d.width));
  add("height", String(spec.height), String(d.height));
  for (const [k, v] of spec.extra) out.push(`${k}: ${v}`);
  return out.join("\n");
}
function parseTableRef(ref) {
  const m = /^\s*(?:\[([^\]]+)\])?\s*(.+?)\s*$/.exec(ref);
  return { note: m?.[1]?.trim() || null, id: m?.[2] ?? "" };
}

// src/chart/model.ts
function resolveColumn(grid, ref) {
  const r = ref.trim();
  if (!r) return -1;
  const header = grid[0] ?? [];
  const byName = header.findIndex((h) => cellText(h).toLowerCase() === r.toLowerCase());
  if (byName >= 0) return byName;
  if (/^[A-Za-z]{1,2}$/.test(r)) {
    let n = 0;
    for (const ch of r.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
    return n - 1 < header.length ? n - 1 : -1;
  }
  return -1;
}
function cellText(raw) {
  return normalizeText(raw).replace(/^\[( |x|X)\]\s*/, "").trim();
}
var numOf = (raw) => {
  const n = parseNumeric(raw ?? "");
  return n ? n.value : null;
};
function buildModel(grid, spec, warn = (k) => k) {
  const warnings = [];
  const body = grid.slice(1, Math.max(1, grid.length - spec.skipLast));
  const xc = resolveColumn(grid, spec.x);
  if (spec.x && xc < 0) warnings.push(warn("c.warn_column", spec.x));
  const categories = body.map((row, i) => xc >= 0 ? cellText(row[xc] ?? "") : String(i + 1));
  const xs = body.map((row, i) => xc >= 0 ? numOf(row[xc]) : i + 1);
  const colors = spec.colors.length ? spec.colors : DEFAULT_COLORS;
  const series = [];
  spec.y.forEach((ref, k) => {
    const c = resolveColumn(grid, ref);
    if (c < 0) {
      warnings.push(warn("c.warn_column", ref));
      return;
    }
    const name = cellText(grid[0]?.[c] ?? ref) || ref;
    const isY2 = spec.y2.some((r) => resolveColumn(grid, r) === c);
    const asLine = spec.lines.some((r) => resolveColumn(grid, r) === c);
    let kind = "bar";
    if (spec.type === "line" || spec.type === "radar") kind = "line";
    else if (spec.type === "area") kind = "area";
    else if (spec.type === "scatter") kind = "point";
    else if (spec.type === "combo") kind = asLine ? "line" : "bar";
    series.push({
      name,
      values: body.map((row) => numOf(row[c])),
      color: colors[k % colors.length],
      axis: isY2 ? "y2" : "y",
      kind
    });
  });
  if (series.length && series.every((s) => s.values.every((v) => v == null))) warnings.push(warn("c.warn_no_numbers"));
  return { spec, categories, xs, series, warnings };
}
function histogram(values, count = 0) {
  const v = values.filter((x) => isFinite(x));
  if (!v.length) return [];
  const lo = Math.min(...v);
  const hi = Math.max(...v);
  const k = count > 0 ? count : Math.max(1, Math.ceil(Math.log2(v.length) + 1));
  if (lo === hi) return [{ lo, hi, count: v.length }];
  const w = (hi - lo) / k;
  const bins = Array.from({ length: k }, (_, i) => ({ lo: lo + i * w, hi: lo + (i + 1) * w, count: 0 }));
  for (const x of v) bins[Math.min(k - 1, Math.floor((x - lo) / w))].count++;
  return bins;
}
function quantile(sorted, p) {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * p;
  const b = Math.floor(pos);
  const rest = pos - b;
  return sorted[b + 1] !== void 0 ? sorted[b] + rest * (sorted[b + 1] - sorted[b]) : sorted[b];
}
function boxStats(values) {
  const s = values.filter((x) => isFinite(x)).sort((a, b) => a - b);
  if (!s.length) return null;
  const q1 = quantile(s, 0.25);
  const q3 = quantile(s, 0.75);
  const iqr = q3 - q1;
  const loF = q1 - 1.5 * iqr;
  const hiF = q3 + 1.5 * iqr;
  const inside = s.filter((x) => x >= loF && x <= hiF);
  return {
    min: s[0],
    q1,
    median: quantile(s, 0.5),
    q3,
    max: s[s.length - 1],
    lo: inside[0] ?? s[0],
    hi: inside[inside.length - 1] ?? s[s.length - 1],
    outliers: s.filter((x) => x < loF || x > hiF),
    mean: s.reduce((a, b) => a + b, 0) / s.length,
    n: s.length
  };
}
function pareto(categories, values) {
  const items = categories.map((cat, i) => ({ cat, value: values[i] ?? 0 })).filter((x) => x.value > 0);
  items.sort((a, b) => b.value - a.value);
  const total = items.reduce((a, b) => a + b.value, 0) || 1;
  let run = 0;
  return items.map((x) => {
    run += x.value;
    return { ...x, cum: run / total };
  });
}
function r2Of(xs, ys, f) {
  const mean = ys.reduce((a, b) => a + b, 0) / ys.length;
  let ssr = 0;
  let sst = 0;
  for (let i = 0; i < xs.length; i++) {
    ssr += (ys[i] - f(xs[i])) ** 2;
    sst += (ys[i] - mean) ** 2;
  }
  return sst ? 1 - ssr / sst : 1;
}
var fmt = (v) => {
  const a = Math.abs(v);
  return a !== 0 && (a < 1e-3 || a >= 1e6) ? v.toExponential(3) : String(Math.round(v * 1e4) / 1e4);
};
function fitTrend(kind, pts) {
  const p = pts.filter((q) => isFinite(q.x) && isFinite(q.y));
  if (p.length < (kind === "poly2" ? 3 : 2)) return null;
  const xs = p.map((q) => q.x);
  const ys = p.map((q) => q.y);
  const lin = (X, Y) => {
    const n = X.length;
    const sx = X.reduce((a, b3) => a + b3, 0);
    const sy = Y.reduce((a, b3) => a + b3, 0);
    const sxx = X.reduce((a, b3) => a + b3 * b3, 0);
    const sxy = X.reduce((a, b3, i) => a + b3 * Y[i], 0);
    const den = n * sxx - sx * sx;
    if (!den) return null;
    const b = (n * sxy - sx * sy) / den;
    return { a: (sy - b * sx) / n, b };
  };
  if (kind === "linear") {
    const c = lin(xs, ys);
    if (!c) return null;
    const f2 = (x) => c.a + c.b * x;
    return { at: f2, r2: r2Of(xs, ys, f2), label: `y = ${fmt(c.b)}x ${c.a < 0 ? "-" : "+"} ${fmt(Math.abs(c.a))}` };
  }
  if (kind === "exp") {
    if (ys.some((y) => y <= 0)) return null;
    const c = lin(xs, ys.map(Math.log));
    if (!c) return null;
    const f2 = (x) => Math.exp(c.a) * Math.exp(c.b * x);
    return { at: f2, r2: r2Of(xs, ys, f2), label: `y = ${fmt(Math.exp(c.a))}e^(${fmt(c.b)}x)` };
  }
  if (kind === "log") {
    if (xs.some((x) => x <= 0)) return null;
    const c = lin(xs.map(Math.log), ys);
    if (!c) return null;
    const f2 = (x) => c.a + c.b * Math.log(x);
    return { at: f2, r2: r2Of(xs, ys, f2), label: `y = ${fmt(c.b)}ln(x) ${c.a < 0 ? "-" : "+"} ${fmt(Math.abs(c.a))}` };
  }
  const S = (k) => xs.reduce((a, x) => a + x ** k, 0);
  const T = (k) => xs.reduce((a, x, i) => a + x ** k * ys[i], 0);
  const M = [
    [p.length, S(1), S(2), T(0)],
    [S(1), S(2), S(3), T(1)],
    [S(2), S(3), S(4), T(2)]
  ];
  for (let i = 0; i < 3; i++) {
    let piv = i;
    for (let r = i + 1; r < 3; r++) if (Math.abs(M[r][i]) > Math.abs(M[piv][i])) piv = r;
    [M[i], M[piv]] = [M[piv], M[i]];
    if (!M[i][i]) return null;
    for (let r = 0; r < 3; r++) {
      if (r === i) continue;
      const f2 = M[r][i] / M[i][i];
      for (let c = i; c < 4; c++) M[r][c] -= f2 * M[i][c];
    }
  }
  const c0 = M[0][3] / M[0][0];
  const c1 = M[1][3] / M[1][1];
  const c2 = M[2][3] / M[2][2];
  const f = (x) => c0 + c1 * x + c2 * x * x;
  return { at: f, r2: r2Of(xs, ys, f), label: `y = ${fmt(c2)}x\xB2 ${c1 < 0 ? "-" : "+"} ${fmt(Math.abs(c1))}x ${c0 < 0 ? "-" : "+"} ${fmt(Math.abs(c0))}` };
}
function movingAverage(values, period = 3) {
  return values.map((_, i) => {
    if (i < period - 1) return null;
    const win = values.slice(i - period + 1, i + 1);
    if (win.some((v) => v == null)) return null;
    return win.reduce((a, b) => a + b, 0) / period;
  });
}
function niceTicks(lo, hi, target = 5) {
  if (!isFinite(lo) || !isFinite(hi)) return [0, 1];
  if (lo === hi) {
    const d = lo === 0 ? 1 : Math.abs(lo) * 0.1;
    lo -= d;
    hi += d;
  }
  const span = hi - lo;
  const raw = span / Math.max(1, target);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= target + 1) ?? 10 * mag;
  const first = Math.floor(lo / step) * step;
  const out = [];
  for (let v = first; v <= hi + step * 1e-9; v += step) out.push(Math.round(v / step) * step);
  if (out[out.length - 1] < hi - step * 1e-9) out.push(out[out.length - 1] + step);
  return out.map((v) => Number(v.toPrecision(12)));
}
function logTicks(lo, hi) {
  const a = Math.floor(Math.log10(Math.max(lo, 1e-12)));
  const b = Math.ceil(Math.log10(Math.max(hi, 1e-12)));
  const out = [];
  for (let e = a; e <= Math.max(b, a + 1); e++) out.push(Number(Math.pow(10, e).toPrecision(12)));
  return out;
}
function extent(values, includeZero) {
  const v = values.filter((x) => x != null && isFinite(x));
  if (!v.length) return [0, 1];
  let lo = Math.min(...v);
  let hi = Math.max(...v);
  if (includeZero) {
    lo = Math.min(0, lo);
    hi = Math.max(0, hi);
  }
  return [lo, hi];
}
function tickLabel(v) {
  const a = Math.abs(v);
  if (a !== 0 && (a < 1e-3 || a >= 1e9)) return v.toExponential(1);
  return v.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

// src/chart/svg.ts
var el = (tag, attrs = {}, children, text) => ({
  tag,
  attrs,
  children,
  text
});
var TXT = "var(--text-normal)";
var MUTED = "var(--text-muted)";
var GRID = "var(--background-modifier-border)";
var dash = (s) => s === "dashed" ? "6 4" : s === "dotted" ? "2 3" : "";
function linScale(lo, hi, p0, p1, log, fixLo, fixHi) {
  if (log) {
    const l = Math.max(fixLo ?? lo, 1e-12);
    const h = Math.max(fixHi ?? hi, l * 10);
    const ticks2 = logTicks(l, h);
    const a2 = Math.log10(ticks2[0]);
    const b3 = Math.log10(ticks2[ticks2.length - 1]);
    return { map: (v) => p0 + (Math.log10(Math.max(v, 1e-12)) - a2) / (b3 - a2 || 1) * (p1 - p0), ticks: ticks2, lo: ticks2[0], hi: ticks2[ticks2.length - 1], log };
  }
  const ticks = niceTicks(fixLo ?? lo, fixHi ?? hi);
  const a = fixLo ?? ticks[0];
  const b = fixHi ?? ticks[ticks.length - 1];
  const shown = ticks.filter((t2) => t2 >= a - 1e-9 && t2 <= b + 1e-9);
  return { map: (v) => p0 + (v - a) / (b - a || 1) * (p1 - p0), ticks: shown, lo: a, hi: b, log };
}
function frameFor(m, hasY2) {
  const s = m.spec;
  const legendSpace = s.legend === "none" ? 0 : s.legend === "right" ? 0 : 22;
  return {
    w: s.width,
    h: s.height,
    left: 56 + (s.yTitle ? 16 : 0),
    right: s.width - (hasY2 ? 56 + (s.y2Title ? 16 : 0) : 16) - (s.legend === "right" ? 120 : 0),
    top: (s.title ? 34 : 12) + (s.legend === "top" ? legendSpace : 0),
    bottom: s.height - 34 - (s.xTitle ? 16 : 0) - (s.legend === "bottom" ? legendSpace : 0)
  };
}
function titles(m, f, hasY2) {
  const s = m.spec;
  const out = [];
  if (s.title) out.push(el("text", { x: f.w / 2, y: 20, "text-anchor": "middle", "font-size": 15, "font-weight": 600, fill: TXT }, void 0, s.title));
  if (s.xTitle) out.push(el("text", { x: (f.left + f.right) / 2, y: f.bottom + 44, "text-anchor": "middle", "font-size": 12, fill: MUTED }, void 0, s.xTitle));
  const yt = s.yTitle + (s.yUnit ? ` [${s.yUnit}]` : "");
  if (yt) {
    const cy = (f.top + f.bottom) / 2;
    out.push(el("text", { x: 14, y: cy, "text-anchor": "middle", "font-size": 12, fill: MUTED, transform: `rotate(-90 14 ${cy})` }, void 0, yt));
  }
  if (hasY2 && s.y2Title) {
    const cy = (f.top + f.bottom) / 2;
    const x = f.right + 50;
    out.push(el("text", { x, y: cy, "text-anchor": "middle", "font-size": 12, fill: MUTED, transform: `rotate(90 ${x} ${cy})` }, void 0, s.y2Title));
  }
  return out;
}
function legend(m, f, items) {
  const pos = m.spec.legend;
  if (pos === "none" || !items.length) return [];
  const out = [];
  if (pos === "right") {
    items.forEach((it, i) => {
      const y2 = f.top + 8 + i * 18;
      const x2 = f.w - 124;
      out.push(swatch(x2, y2, it), el("text", { x: x2 + 18, y: y2 + 4, "font-size": 11, fill: TXT }, void 0, it.name));
    });
    return out;
  }
  const y = pos === "top" ? m.spec.title ? 38 : 14 : f.h - 10;
  const widths = items.map((it) => 24 + Math.min(160, it.name.length * 7.5));
  let x = Math.max(4, (f.w - widths.reduce((a, b) => a + b, 0)) / 2);
  items.forEach((it, i) => {
    out.push(swatch(x, y - 4, it), el("text", { x: x + 16, y, "font-size": 11, fill: TXT }, void 0, it.name));
    x += widths[i];
  });
  return out;
}
function swatch(x, y, it) {
  return it.line ? el("line", { x1: x, y1: y, x2: x + 12, y2: y, stroke: it.color, "stroke-width": 2.5 }) : el("rect", { x, y: y - 5, width: 12, height: 10, fill: it.color, rx: 2 });
}
function yAxis(sc, f, side, unit = "") {
  const out = [];
  const x = side === "left" ? f.left : f.right;
  for (const t2 of sc.ticks) {
    const y = sc.map(t2);
    if (side === "left") out.push(el("line", { x1: f.left, x2: f.right, y1: y, y2: y, stroke: GRID, "stroke-width": 1 }));
    out.push(
      el(
        "text",
        { x: side === "left" ? x - 6 : x + 6, y: y + 4, "text-anchor": side === "left" ? "end" : "start", "font-size": 11, fill: MUTED },
        void 0,
        tickLabel(t2) + unit
      )
    );
  }
  out.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: MUTED, "stroke-width": 1 }));
  return out;
}
function catAxis(cats, f, band) {
  const out = [el("line", { x1: f.left, x2: f.right, y1: f.bottom, y2: f.bottom, stroke: MUTED, "stroke-width": 1 })];
  const every = Math.max(1, Math.ceil(cats.length / Math.max(1, (f.right - f.left) / 48)));
  cats.forEach((c, i) => {
    if (i % every) return;
    const x = f.left + band * (i + 0.5);
    const label = c.length > 14 ? c.slice(0, 13) + "\u2026" : c;
    out.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, void 0, label));
  });
  return out;
}
function refLines(m, f, sy, sx) {
  const out = [];
  for (const r of m.spec.refLines) {
    const color = r.color ?? "#E45756";
    if (r.axis === "x" && sx) {
      const x = sx.map(r.value);
      if (x < f.left || x > f.right) continue;
      out.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
      out.push(el("text", { x: x + 3, y: f.top + 10, "font-size": 10, fill: color }, void 0, r.label));
      continue;
    }
    const y = sy.map(r.value);
    if (y < f.top - 1 || y > f.bottom + 1) continue;
    out.push(el("line", { x1: f.left, x2: f.right, y1: y, y2: y, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
    out.push(el("text", { x: f.right - 4, y: y - 4, "text-anchor": "end", "font-size": 10, fill: color }, void 0, `${r.label} (${tickLabel(r.value)})`));
  }
  return out;
}
function pathOf(pts) {
  let d = "";
  let pen = false;
  for (const p of pts) {
    if (!p) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    pen = true;
  }
  return d;
}
function trendNodes(m, pts, sx, sy, xlo, xhi, color) {
  const kind = m.spec.trend;
  if (kind === "none" || kind === "movavg") return [];
  const fit = fitTrend(kind, pts);
  if (!fit) return [];
  const n = 40;
  const line = [];
  for (let i = 0; i <= n; i++) {
    const x = xlo + (xhi - xlo) * i / n;
    const y = fit.at(x);
    if (isFinite(y)) line.push({ x: sx(x), y: sy(y) });
  }
  return [
    el("path", { d: pathOf(line), fill: "none", stroke: color, "stroke-width": 1.5, "stroke-dasharray": "4 3", opacity: 0.9 }),
    el("text", { x: sx(xhi) - 4, y: sy(fit.at(xhi)) - 6, "text-anchor": "end", "font-size": 10, fill: color }, void 0, `${fit.label}  R\xB2=${fit.r2.toFixed(3)}`)
  ];
}
function cartesian(m) {
  const s = m.spec;
  const ser = m.series;
  const left = ser.filter((x) => x.axis === "y");
  const right = ser.filter((x) => x.axis === "y2");
  const hasY2 = right.length > 0;
  const f = frameFor(m, hasY2);
  const stacked = s.type === "stacked";
  const barish = (x) => x.kind === "bar";
  let lv = left.flatMap((x) => x.values);
  if (stacked) {
    lv = m.categories.flatMap((_, i) => {
      let pos = 0;
      let neg = 0;
      for (const x of left) {
        const v = x.values[i] ?? 0;
        if (v >= 0) pos += v;
        else neg += v;
      }
      return [pos, neg];
    });
  }
  lv = lv.concat(s.refLines.filter((r) => r.axis !== "x").map((r) => r.value));
  const [lo, hi] = extent(lv, !s.logY && (left.some(barish) || s.type === "area"));
  const sy = linScale(lo, hi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
  const [lo2, hi2] = extent(right.flatMap((x) => x.values), right.some(barish));
  const sy2 = linScale(lo2, hi2, f.bottom, f.top, false, null, null);
  const nodes = [...titles(m, f, hasY2), ...yAxis(sy, f, "left", "")];
  if (hasY2) nodes.push(...yAxis(sy2, f, "right"));
  const n = Math.max(1, m.categories.length);
  const band = (f.right - f.left) / n;
  nodes.push(...catAxis(m.categories, f, band));
  const bars = ser.filter(barish);
  const bw = stacked ? band * 0.6 : band * 0.75 / Math.max(1, bars.length);
  const base = (scale) => scale.map(scale.log ? scale.lo : Math.max(scale.lo, Math.min(0, scale.hi)));
  const clip = (y) => Math.max(f.top, Math.min(f.bottom, y));
  const posAcc = new Array(n).fill(0);
  const negAcc = new Array(n).fill(0);
  bars.forEach((x, k) => {
    const scale = x.axis === "y2" ? sy2 : sy;
    x.values.forEach((v, i) => {
      if (v == null) return;
      let y0;
      let y1;
      let bx;
      if (stacked) {
        const acc = v >= 0 ? posAcc : negAcc;
        y0 = scale.map(acc[i]);
        acc[i] += v;
        y1 = scale.map(acc[i]);
        bx = f.left + band * i + (band - bw) / 2;
      } else {
        y0 = base(scale);
        y1 = scale.map(v);
        bx = f.left + band * i + band * 0.125 + bw * k;
      }
      const top = clip(Math.min(y0, y1));
      const h = Math.abs(clip(y1) - clip(y0));
      nodes.push(el("rect", { x: bx, y: top, width: Math.max(1, bw - 1), height: Math.max(0, h), fill: x.color, rx: 1.5 }, [el("title", {}, void 0, `${x.name} / ${m.categories[i]}: ${tickLabel(v)}`)]));
    });
  });
  for (const x of ser.filter((q) => !barish(q))) {
    const scale = x.axis === "y2" ? sy2 : sy;
    const pts = x.values.map((v, i) => v == null ? null : { x: f.left + band * (i + 0.5), y: clip(scale.map(v)) });
    if (x.kind === "area") {
      const real = pts.filter((p) => !!p);
      if (real.length) {
        const b0 = base(scale);
        nodes.push(el("path", { d: `${pathOf(real)}L${real[real.length - 1].x},${b0}L${real[0].x},${b0}Z`, fill: x.color, opacity: 0.25 }));
      }
    }
    nodes.push(el("path", { d: pathOf(pts), fill: "none", stroke: x.color, "stroke-width": 2, "stroke-dasharray": dash(s.lineStyle) }));
    if (s.markers) {
      pts.forEach((p, i) => {
        if (p) nodes.push(el("circle", { cx: p.x, cy: p.y, r: 3, fill: x.color }, [el("title", {}, void 0, `${x.name} / ${m.categories[i]}: ${tickLabel(x.values[i])}`)]));
      });
    }
  }
  const first = left[0];
  if (first && s.trend !== "none") {
    if (s.trend === "movavg") {
      const ma = movingAverage(first.values, 3);
      nodes.push(el("path", { d: pathOf(ma.map((v, i) => v == null ? null : { x: f.left + band * (i + 0.5), y: clip(sy.map(v)) })), fill: "none", stroke: MUTED, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
    } else {
      const pts = first.values.map((v, i) => ({ x: i + 1, y: v })).filter((p) => p.y != null);
      nodes.push(...trendNodes(m, pts, (x) => f.left + band * (x - 0.5), (y) => clip(sy.map(y)), 1, n, MUTED));
    }
  }
  nodes.push(...refLines(m, f, sy));
  nodes.push(...legend(m, f, ser.map((x) => ({ name: x.name + (x.axis === "y2" ? " (\u2192)" : ""), color: x.color, line: !barish(x) }))));
  return nodes;
}
function hbar(m) {
  const s = m.spec;
  const f = frameFor(m, false);
  f.left = Math.max(f.left, 90);
  const vals = m.series.flatMap((x) => x.values).concat(s.refLines.map((r) => r.value));
  const [lo, hi] = extent(vals, true);
  const sx = linScale(lo, hi, f.left, f.right, s.logY, s.yMin, s.yMax);
  const n = Math.max(1, m.categories.length);
  const band = (f.bottom - f.top) / n;
  const bh = band * 0.75 / Math.max(1, m.series.length);
  const nodes = [...titles(m, f, false)];
  for (const t2 of sx.ticks) {
    const x = sx.map(t2);
    nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: GRID }));
    nodes.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, void 0, tickLabel(t2)));
  }
  m.categories.forEach((c, i) => {
    nodes.push(el("text", { x: f.left - 6, y: f.top + band * (i + 0.5) + 4, "text-anchor": "end", "font-size": 11, fill: MUTED }, void 0, c.length > 14 ? c.slice(0, 13) + "\u2026" : c));
  });
  const x0 = sx.map(sx.log ? sx.lo : Math.max(sx.lo, Math.min(0, sx.hi)));
  m.series.forEach((ser, k) => {
    ser.values.forEach((v, i) => {
      if (v == null) return;
      const x1 = Math.max(f.left, Math.min(f.right, sx.map(v)));
      nodes.push(el("rect", { x: Math.min(x0, x1), y: f.top + band * i + band * 0.125 + bh * k, width: Math.abs(x1 - x0), height: Math.max(1, bh - 1), fill: ser.color, rx: 1.5 }, [el("title", {}, void 0, `${ser.name} / ${m.categories[i]}: ${tickLabel(v)}`)]));
    });
  });
  for (const r of s.refLines) {
    const x = sx.map(r.value);
    const color = r.color ?? "#E45756";
    nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: color, "stroke-width": 1.5, "stroke-dasharray": "5 3" }));
    nodes.push(el("text", { x: x + 3, y: f.top + 10, "font-size": 10, fill: color }, void 0, r.label));
  }
  nodes.push(el("line", { x1: f.left, x2: f.left, y1: f.top, y2: f.bottom, stroke: MUTED }));
  nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
  return nodes;
}
function scatter(m) {
  const s = m.spec;
  const f = frameFor(m, false);
  const xs = m.xs;
  const allY = m.series.flatMap((x) => x.values).concat(s.refLines.filter((r) => r.axis !== "x").map((r) => r.value));
  const [xlo, xhi] = extent(xs.concat(s.refLines.filter((r) => r.axis === "x").map((r) => r.value)), false);
  const [ylo, yhi] = extent(allY, false);
  const sx = linScale(xlo, xhi, f.left, f.right, s.logX, s.xMin, s.xMax);
  const sy = linScale(ylo, yhi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
  const nodes = [...titles(m, f, false), ...yAxis(sy, f, "left")];
  nodes.push(el("line", { x1: f.left, x2: f.right, y1: f.bottom, y2: f.bottom, stroke: MUTED }));
  for (const t2 of sx.ticks) {
    const x = sx.map(t2);
    nodes.push(el("line", { x1: x, x2: x, y1: f.top, y2: f.bottom, stroke: GRID }));
    nodes.push(el("text", { x, y: f.bottom + 16, "text-anchor": "middle", "font-size": 11, fill: MUTED }, void 0, tickLabel(t2)));
  }
  for (const ser of m.series) {
    const pts = [];
    ser.values.forEach((v, i) => {
      const x = xs[i];
      if (v == null || x == null) return;
      pts.push({ x, y: v });
      nodes.push(el("circle", { cx: sx.map(x), cy: sy.map(v), r: 3.5, fill: ser.color, opacity: 0.85 }, [el("title", {}, void 0, `${ser.name}: (${tickLabel(x)}, ${tickLabel(v)})`)]));
    });
    if (s.lineStyle !== "solid" || s.type === "scatter") {
      if (s.lineStyle !== "solid") {
        const sorted = [...pts].sort((a, b) => a.x - b.x).map((p) => ({ x: sx.map(p.x), y: sy.map(p.y) }));
        nodes.push(el("path", { d: pathOf(sorted), fill: "none", stroke: ser.color, "stroke-width": 1.5, "stroke-dasharray": dash(s.lineStyle) }));
      }
    }
    if (s.trend !== "none" && s.trend !== "movavg") nodes.push(...trendNodes(m, pts, sx.map, sy.map, sx.lo, sx.hi, ser.color));
  }
  nodes.push(...refLines(m, f, sy, sx));
  nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
  return nodes;
}
function pie(m) {
  const s = m.spec;
  const ser = m.series[0];
  const nodes = [];
  const f = frameFor(m, false);
  nodes.push(...titles(m, { ...f, left: 0, right: f.w }, false));
  if (!ser) return nodes;
  const items = m.categories.map((c, i) => ({ c, v: ser.values[i] ?? 0 })).filter((x) => x.v > 0);
  const total = items.reduce((a, b) => a + b.v, 0);
  if (!total) return nodes;
  const cx = (f.left + f.right) / 2;
  const cy = (f.top + f.bottom) / 2;
  const r = Math.max(20, Math.min(f.right - f.left, f.bottom - f.top) / 2 - 18);
  const inner = s.type === "donut" ? r * 0.55 : 0;
  const colors = s.colors.length ? s.colors : DEFAULT_COLORS;
  let a0 = -Math.PI / 2;
  items.forEach((it, i) => {
    const frac = it.v / total;
    const a1 = a0 + frac * Math.PI * 2;
    const big = frac > 0.5 ? 1 : 0;
    const p = (rad, a) => `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
    const d = frac >= 0.9999 ? `M${p(r, 0)}A${r},${r} 0 1 1 ${p(r, Math.PI)}A${r},${r} 0 1 1 ${p(r, 0)}` + (inner ? `M${p(inner, 0)}A${inner},${inner} 0 1 0 ${p(inner, Math.PI)}A${inner},${inner} 0 1 0 ${p(inner, 0)}` : "") : inner ? `M${p(r, a0)}A${r},${r} 0 ${big} 1 ${p(r, a1)}L${p(inner, a1)}A${inner},${inner} 0 ${big} 0 ${p(inner, a0)}Z` : `M${cx},${cy}L${p(r, a0)}A${r},${r} 0 ${big} 1 ${p(r, a1)}Z`;
    const color = colors[i % colors.length];
    nodes.push(el("path", { d, fill: color, stroke: "var(--background-primary)", "stroke-width": 1.5, "fill-rule": "evenodd" }, [el("title", {}, void 0, `${it.c}: ${tickLabel(it.v)} (${(frac * 100).toFixed(1)}%)`)]));
    if (frac >= 0.04) {
      const mid = (a0 + a1) / 2;
      const lr = inner ? (r + inner) / 2 : r * 0.65;
      nodes.push(el("text", { x: cx + lr * Math.cos(mid), y: cy + lr * Math.sin(mid) + 4, "text-anchor": "middle", "font-size": 11, fill: "#fff", "font-weight": 600 }, void 0, `${(frac * 100).toFixed(0)}%`));
    }
    a0 = a1;
  });
  nodes.push(...legend(m, f, items.map((it, i) => ({ name: it.c, color: colors[i % colors.length] }))));
  return nodes;
}
function histo(m) {
  const ser = m.series[0];
  const vals = (ser?.values ?? []).filter((v) => v != null);
  const bins = histogram(vals, m.spec.bins);
  const cats = bins.map((b) => `${tickLabel(b.lo)}\u2013${tickLabel(b.hi)}`);
  return cartesian({
    ...m,
    spec: { ...m.spec, type: "bar", trend: "none" },
    categories: cats,
    series: [{ name: ser?.name ?? "", values: bins.map((b) => b.count), color: ser?.color ?? DEFAULT_COLORS[0], axis: "y", kind: "bar" }]
  });
}
function paretoChart(m) {
  const ser = m.series[0];
  if (!ser) return cartesian(m);
  const items = pareto(m.categories, ser.values);
  return cartesian({
    ...m,
    spec: { ...m.spec, type: "combo", y2Title: m.spec.y2Title || "%", trend: "none" },
    categories: items.map((x) => x.cat),
    series: [
      { name: ser.name, values: items.map((x) => x.value), color: ser.color, axis: "y", kind: "bar" },
      { name: "%", values: items.map((x) => Math.round(x.cum * 1e3) / 10), color: DEFAULT_COLORS[1], axis: "y2", kind: "line" }
    ]
  });
}
function box(m) {
  const s = m.spec;
  const f = frameFor(m, false);
  const stats = m.series.map((x) => ({ x, b: boxStats(x.values.filter((v) => v != null)) }));
  const all = stats.flatMap((q) => q.b ? [q.b.min, q.b.max] : []).concat(s.refLines.map((r) => r.value));
  const [lo, hi] = extent(all, false);
  const sy = linScale(lo, hi, f.bottom, f.top, s.logY, s.yMin, s.yMax);
  const nodes = [...titles(m, f, false), ...yAxis(sy, f, "left")];
  const n = Math.max(1, stats.length);
  const band = (f.right - f.left) / n;
  nodes.push(...catAxis(stats.map((q) => q.x.name), f, band));
  stats.forEach(({ x, b }, i) => {
    if (!b) return;
    const cx = f.left + band * (i + 0.5);
    const w = Math.min(60, band * 0.5);
    const y = sy.map;
    const tip = `${x.name}: n=${b.n}, min=${tickLabel(b.min)}, Q1=${tickLabel(b.q1)}, median=${tickLabel(b.median)}, Q3=${tickLabel(b.q3)}, max=${tickLabel(b.max)}`;
    nodes.push(el("line", { x1: cx, x2: cx, y1: y(b.lo), y2: y(b.q1), stroke: x.color, "stroke-width": 1.5 }));
    nodes.push(el("line", { x1: cx, x2: cx, y1: y(b.q3), y2: y(b.hi), stroke: x.color, "stroke-width": 1.5 }));
    nodes.push(el("line", { x1: cx - w / 4, x2: cx + w / 4, y1: y(b.lo), y2: y(b.lo), stroke: x.color, "stroke-width": 1.5 }));
    nodes.push(el("line", { x1: cx - w / 4, x2: cx + w / 4, y1: y(b.hi), y2: y(b.hi), stroke: x.color, "stroke-width": 1.5 }));
    nodes.push(el("rect", { x: cx - w / 2, y: y(b.q3), width: w, height: Math.max(1, y(b.q1) - y(b.q3)), fill: x.color, "fill-opacity": 0.3, stroke: x.color, "stroke-width": 1.5 }, [el("title", {}, void 0, tip)]));
    nodes.push(el("line", { x1: cx - w / 2, x2: cx + w / 2, y1: y(b.median), y2: y(b.median), stroke: x.color, "stroke-width": 2.5 }));
    nodes.push(el("text", { x: cx, y: y(b.mean) + 4, "text-anchor": "middle", "font-size": 11, fill: x.color }, void 0, "\xD7"));
    for (const o of b.outliers) nodes.push(el("circle", { cx, cy: y(o), r: 3, fill: "none", stroke: x.color }));
  });
  nodes.push(...refLines(m, f, sy));
  return nodes;
}
function radar(m) {
  const s = m.spec;
  const f = frameFor(m, false);
  const nodes = [...titles(m, { ...f, left: 0, right: f.w }, false)];
  const n = m.categories.length;
  if (n < 3) return cartesian({ ...m, spec: { ...s, type: "line" } });
  const cx = (f.left + f.right) / 2;
  const cy = (f.top + f.bottom) / 2;
  const r = Math.max(20, Math.min(f.right - f.left, f.bottom - f.top) / 2 - 24);
  const [, hi] = extent(m.series.flatMap((x) => x.values), true);
  const ticks = niceTicks(0, s.yMax ?? hi, 4);
  const top = ticks[ticks.length - 1] || 1;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    return { x: cx + r * v * Math.cos(a) / top, y: cy + r * v * Math.sin(a) / top };
  };
  for (const t2 of ticks) {
    if (!t2) continue;
    const ring = m.categories.map((_, i) => pt(i, t2));
    nodes.push(el("path", { d: pathOf(ring) + "Z", fill: "none", stroke: GRID }));
    nodes.push(el("text", { x: cx + 3, y: pt(0, t2).y + 10, "font-size": 10, fill: MUTED }, void 0, tickLabel(t2)));
  }
  m.categories.forEach((c, i) => {
    const e = pt(i, top);
    nodes.push(el("line", { x1: cx, y1: cy, x2: e.x, y2: e.y, stroke: GRID }));
    const l = pt(i, top * 1.12);
    nodes.push(el("text", { x: l.x, y: l.y + 4, "text-anchor": l.x < cx - 4 ? "end" : l.x > cx + 4 ? "start" : "middle", "font-size": 11, fill: MUTED }, void 0, c));
  });
  for (const ser of m.series) {
    const pts = ser.values.map((v, i) => pt(i, v ?? 0));
    nodes.push(el("path", { d: pathOf(pts) + "Z", fill: ser.color, "fill-opacity": 0.2, stroke: ser.color, "stroke-width": 2, "stroke-dasharray": dash(s.lineStyle) }));
    if (s.markers) pts.forEach((p) => nodes.push(el("circle", { cx: p.x, cy: p.y, r: 2.5, fill: ser.color })));
  }
  nodes.push(...legend(m, f, m.series.map((x) => ({ name: x.name, color: x.color }))));
  return nodes;
}
function chartTree(m) {
  let body;
  switch (m.spec.type) {
    case "pie":
    case "donut":
      body = pie(m);
      break;
    case "hbar":
      body = hbar(m);
      break;
    case "scatter":
      body = scatter(m);
      break;
    case "histogram":
      body = histo(m);
      break;
    case "pareto":
      body = paretoChart(m);
      break;
    case "box":
      body = box(m);
      break;
    case "radar":
      body = radar(m);
      break;
    default:
      body = cartesian(m);
  }
  return el(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: `0 0 ${m.spec.width} ${m.spec.height}`,
      width: "100%",
      class: "pte-chart-svg",
      role: "img",
      "aria-label": m.spec.title || m.spec.type,
      "font-family": "var(--font-interface)"
    },
    body
  );
}
function toSvgString(n) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const attrs = Object.entries(n.attrs).map(([k, v]) => ` ${k}="${esc(String(v))}"`).join("");
  const inner = (n.text != null ? esc(n.text) : "") + (n.children ?? []).map(toSvgString).join("");
  return `<${n.tag}${attrs}>${inner}</${n.tag}>`;
}

// src/chart/render.ts
var SVG_NS = "http://www.w3.org/2000/svg";
function toSvgElement(n, doc = document) {
  const node = doc.createElementNS(SVG_NS, n.tag);
  for (const [k, v] of Object.entries(n.attrs)) {
    if (k === "xmlns") continue;
    if (/^on/i.test(k)) continue;
    node.setAttribute(k, String(v));
  }
  if (n.text != null) node.textContent = n.text;
  for (const c of n.children ?? []) node.appendChild(toSvgElement(c, doc));
  return node;
}
var STANDALONE = [
  [/var\(--text-normal\)/g, "#222222"],
  [/var\(--text-muted\)/g, "#666666"],
  [/var\(--background-modifier-border\)/g, "#d0d0d0"],
  [/var\(--background-primary\)/g, "#ffffff"],
  [/var\(--font-interface\)/g, "sans-serif"],
  [/var\(--[a-z0-9-]+\)/g, "#888888"]
];
function standaloneSvg(svg) {
  let out = svg;
  for (const [re, v] of STANDALONE) out = out.replace(re, v);
  return out;
}

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i = 0; i < 31; ++i) {
    b[i] = start += 1 << eb[i - 1];
  }
  var r = new i32(b[30]);
  for (var i = 1; i < 30; ++i) {
    for (var j = b[i]; j < b[i + 1]; ++j) {
      r[j] = j - b[i] << 5 | i;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = function(cd, mb, r) {
  var s = cd.length;
  var i = 0;
  var l = new u16(mb);
  for (; i < s; ++i) {
    if (cd[i])
      ++l[cd[i] - 1];
  }
  var le = new u16(mb);
  for (i = 1; i < mb; ++i) {
    le[i] = le[i - 1] + l[i - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        var sv = i << 4 | cd[i];
        var r_1 = mb - cd[i];
        var v = le[cd[i] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
      }
    }
  }
  return co;
};
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i = 1; i < a.length; ++i) {
    if (a[i] > m)
      m = a[i];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t2 = s + l;
        if (t2 > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t2), bt);
        st.b = bt += l, st.p = pos = t2 * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i = 0; i < hcLen; ++i) {
          clt[clim[i]] = bits(dat, pos + i * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i = 0; i < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i = sym - 257, b = fleb[i];
          add = bits(dat, pos, (1 << b) - 1) + fl[i];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t2 = [];
  for (var i = 0; i < d.length; ++i) {
    if (d[i])
      t2.push({ s: i, f: d[i] });
  }
  var s = t2.length;
  var t22 = t2.slice();
  if (!s)
    return { t: et, l: 0 };
  if (s == 1) {
    var v = new u8(t2[0].s + 1);
    v[t2[0].s] = 1;
    return { t: v, l: 1 };
  }
  t2.sort(function(a, b) {
    return a.f - b.f;
  });
  t2.push({ s: -1, f: 25001 });
  var l = t2[0], r = t2[1], i0 = 0, i1 = 1, i2 = 2;
  t2[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t2[t2[i0].f < t2[i2].f ? i0++ : i2++];
    r = t2[i0 != i1 && t2[i0].f < t2[i2].f ? i0++ : i2++];
    t2[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t22[0].s;
  for (var i = 1; i < s; ++i) {
    if (t22[i].s > maxSym)
      maxSym = t22[i].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t2[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t22.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i < s; ++i) {
      var i2_1 = t22[i].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t22[i].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i;
    }
    for (; i >= 0 && dt; --i) {
      var i2_3 = t22[i].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i = 1; i <= s; ++i) {
    if (c[i] == cln && i != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i = 0; i < cl.length; ++i)
    l += cf[i] * cl[i];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i = 0; i < s; ++i)
    out[o + i + 4] = dat[i];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i = 0; i < lclt.length; ++i)
    ++lcfreq[lclt[i] & 31];
  for (var i = 0; i < lcdt.length; ++i)
    ++lcfreq[lcdt[i] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i = 0; i < nlcc; ++i)
      wbits(out, p + 3 * i, lct[clim[i]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i = 0; i < clct.length; ++i) {
        var len = clct[i] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i = 0; i < li; ++i) {
    var sym = syms[i];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z || dat.length;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i2) {
      return (dat[i2] ^ dat[i2 + 1] << bs1_1 ^ dat[i2 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
    for (; i + 2 < s; ++i) {
      var hv = hsh(i);
      var imod = i & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i) {
        var rem = s - i;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i - bs, pos);
          li = lc_1 = eb = 0, bs = i;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i + l] == dat[i + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i];
          ++lf[dat[i]];
        }
      }
    }
    for (i = Math.max(i, wi); i < s; ++i) {
      syms[li++] = dat[i];
      ++lf[dat[i]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i, st.w = wi;
    }
  } else {
    for (var i = st.w || 0; i < s + lst; i += 65535) {
      var e = i + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ function() {
  var t2 = new Int32Array(256);
  for (var i = 0; i < 256; ++i) {
    var c = i, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t2[i] = c;
  }
  return t2;
}();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i = 0; i < d.length; ++i)
        cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t2, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (val instanceof u8)
      t2[n] = [val, op];
    else {
      t2[n += "/"] = [new u8(0), op];
      fltn(val, n, t2, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i = 0; ; ) {
    var c = d[i++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i + eb > d.length)
      return { s: r, r: slc(d, i - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i++] & 63) << 12 | (d[i++] & 63) << 6 | d[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i++] & 63) << 6 | d[i++] & 63);
  }
};
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i = 0; i < str.length; ++i)
      ar_1[i] = str.charCodeAt(i);
    return ar_1;
  }
  if (te)
    return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i = 0; i < l; ++i) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i = 0; i < dat.length; i += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var zh = function(d, b, z) {
  var fnl = b2(d, b + 28), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl, bs = b4(d, b + 20);
  var _a2 = z && bs == 4294967295 ? z64e(d, es) : [bs, b4(d, b + 24), b4(d, b + 42)], sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), sc, su, fn, es + b2(d, b + 30) + b2(d, b + 32), off];
};
var z64e = function(d, b) {
  for (; b2(d, b) != 1; b += 4 + b2(d, b + 2))
    ;
  return [b8(d, b + 12), b8(d, b + 4), b8(d, b + 20)];
};
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535)
        err(9);
      le += l + 4;
    }
  }
  return le;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, ex = f.extra, col = co && co.length;
  var exl = exfl(ex);
  wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
  if (ce != null)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c != -1) {
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c < 0 ? -c - 2 : c);
    wbytes(d, b + 8, f.size);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exl), b += 16;
  if (ce != null) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  if (exl) {
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var wzf = function(o, b, c, d, e) {
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = {};
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m && m.length;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u8(tot + 22), oe = o, cdl = tot - o;
  for (var i = 0; i < files.length; ++i) {
    var f = files[i];
    wzh(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl(f.extra);
    out.set(f.c, f.o + badd);
    wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe);
  return out;
}
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (!e || data.length - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  if (!c)
    return {};
  var o = b4(data, e + 16);
  var z = o == 4294967295 || c == 65535;
  if (z) {
    var ze = b4(data, e - 12);
    z = b4(data, ze) == 101075792;
    if (z) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i = 0; i < c; ++i) {
    var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2)
        files[fn] = slc(data, b, b + sc);
      else if (c_2 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}

// src/io/xlsx.ts
var xmlEsc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
function xmlUnesc(s) {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10))).replace(/&amp;/g, "&");
}
function colIndex(letters) {
  let n = 0;
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}
function dateToSerial(y, m, d) {
  return Math.round(Date.UTC(y, m - 1, d) / 864e5) + 25569;
}
function serialToIso(serial) {
  const t2 = new Date(Math.round((serial - 25569) * 864e5));
  const p = (n) => String(n).padStart(2, "0");
  const date = `${t2.getUTCFullYear()}-${p(t2.getUTCMonth() + 1)}-${p(t2.getUTCDate())}`;
  const secs = Math.round(serial % 1 * 86400);
  if (!secs) return date;
  return `${date} ${p(Math.floor(secs / 3600))}:${p(Math.floor(secs % 3600 / 60))}`;
}
var toArgb = (c) => {
  if (!c) return null;
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((x) => x + x).join("") : m[1];
  return "FF" + h.toUpperCase();
};
function gridToXlsx(rows, sheetName = "Sheet1", notesOut = (k) => k) {
  const notes = /* @__PURE__ */ new Set();
  const shared = [];
  const sharedIdx = /* @__PURE__ */ new Map();
  const ss = (s) => {
    let i = sharedIdx.get(s);
    if (i == null) {
      i = shared.length;
      shared.push(s);
      sharedIdx.set(s, i);
    }
    return i;
  };
  const styles = [{ fill: null, color: null, bold: false, italic: false, underline: false, strike: false, numFmt: null, align: null }];
  const styleIdx = /* @__PURE__ */ new Map([[JSON.stringify(styles[0]), 0]]);
  const styleOf = (k) => {
    const key = JSON.stringify(k);
    let i = styleIdx.get(key);
    if (i == null) {
      i = styles.length;
      styles.push(k);
      styleIdx.set(key, i);
    }
    return i;
  };
  const sheetRows = [];
  const widths = [];
  rows.forEach((row, r) => {
    const cells = [];
    row.forEach((raw, c) => {
      const p = parseCellContent(raw);
      const em = splitEmphasis(p.inner);
      const textRaw = em.core;
      const text = normalizeText(textRaw.replace(/<br\s*\/?>/gi, "\n")).replace(/\\\|/g, "|");
      const fmtSpec = p.fmt ? fmtFromTag(p.fmt.replace(/^row:/, "")) : null;
      const bold = em.lead.includes("**") || em.lead.includes("__") || cssProp(p.css, "font-weight") === "bold" || r === 0;
      const italic = /(^|[^*])\*(?!\*)|_/.test(em.lead) || cssProp(p.css, "font-style") === "italic";
      const strike = em.lead.includes("~~") || (cssProp(p.css, "text-decoration") ?? "").includes("line-through");
      const underline = (cssProp(p.css, "text-decoration") ?? "").includes("underline") || /^<u>/.test(textRaw);
      let numFmt = null;
      const ref = `${colLetterOf(c)}${r + 1}`;
      if (p.borders) notes.add(notesOut("x.note_borders"));
      if (p.rule && r === 0) notes.add(notesOut("x.note_rules"));
      if (p.list && r === 0) notes.add(notesOut("x.note_lists"));
      widths[c] = Math.max(widths[c] ?? 6, Math.min(60, [...text].length + 2));
      let body = "";
      let type = "";
      const n = parseNumeric(textRaw);
      const date = !n ? parseDateCell(text) : null;
      if (fmtSpec?.kind === "currency") numFmt = `"${fmtSpec.symbol}"#,##0${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}`;
      else if (fmtSpec?.kind === "percent") numFmt = `0${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}%`;
      else if (fmtSpec?.kind === "scientific") numFmt = `0.${"0".repeat(Math.max(1, fmtSpec.decimals))}E+00`;
      else if (fmtSpec?.kind === "number") numFmt = `${fmtSpec.thousands ? "#,##0" : "0"}${fmtSpec.decimals ? "." + "0".repeat(fmtSpec.decimals) : ""}`;
      if (n?.unit) numFmt = `${numFmt ?? (n.decimals ? "0." + "0".repeat(Math.min(n.decimals, 10)) : "0")}" ${n.unit.replace(/"/g, "")}"`;
      if (p.formula) {
        const f = p.formula.replace(/^=/, "");
        if (/!/.test(f)) {
          notes.add(notesOut("x.note_xref"));
        } else {
          body += `<f>${xmlEsc(f.replace(/'([^']*)'/g, '"$1"'))}</f>`;
        }
      }
      if (n && r > 0) {
        body += `<v>${n.value}</v>`;
      } else if (date && r > 0) {
        body += `<v>${dateToSerial(date.y, date.m, date.d)}</v>`;
        numFmt = numFmt ?? "yyyy-mm-dd";
      } else if (text !== "") {
        if (p.formula && !/!/.test(p.formula)) {
          type = ` t="str"`;
          body += `<v>${xmlEsc(text)}</v>`;
        } else {
          type = ` t="s"`;
          body = `<v>${ss(text)}</v>`;
        }
      } else if (!p.formula) {
        return;
      }
      if (p.calc) notes.add(notesOut("x.note_calc"));
      const align = cssProp(p.css, "text-align");
      const s = styleOf({ fill: toArgb(p.bg), color: toArgb(p.fg), bold, italic, underline, strike, numFmt, align });
      cells.push(`<c r="${ref}"${s ? ` s="${s}"` : ""}${type}>${body}</c>`);
    });
    sheetRows.push(`<row r="${r + 1}">${cells.join("")}</row>`);
  });
  const cols = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  const lastRef = `${colLetterOf(Math.max(0, ...rows.map((r) => r.length)) - 1)}${rows.length}`;
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><dimension ref="A1:${lastRef}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` + (cols ? `<cols>${cols}</cols>` : "") + `<sheetData>${sheetRows.join("")}</sheetData>` + (rows.length > 1 ? `<autoFilter ref="A1:${lastRef}"/>` : "") + `</worksheet>`;
  const numFmts = [];
  const numFmtId = /* @__PURE__ */ new Map();
  const fonts = [];
  const fontIdx = /* @__PURE__ */ new Map();
  const fills = [`<fill><patternFill patternType="none"/></fill>`, `<fill><patternFill patternType="gray125"/></fill>`];
  const fillIdx = /* @__PURE__ */ new Map();
  const xfs = styles.map((k) => {
    let nf = 0;
    if (k.numFmt) {
      if (!numFmtId.has(k.numFmt)) {
        numFmtId.set(k.numFmt, 164 + numFmts.length);
        numFmts.push(`<numFmt numFmtId="${164 + numFmts.length}" formatCode="${xmlEsc(k.numFmt)}"/>`);
      }
      nf = numFmtId.get(k.numFmt);
    }
    const fkey = `${k.bold}|${k.italic}|${k.underline}|${k.strike}|${k.color}`;
    if (!fontIdx.has(fkey)) {
      fontIdx.set(fkey, fonts.length);
      fonts.push(
        `<font>${k.bold ? "<b/>" : ""}${k.italic ? "<i/>" : ""}${k.strike ? "<strike/>" : ""}${k.underline ? "<u/>" : ""}<sz val="11"/>${k.color ? `<color rgb="${k.color}"/>` : ""}<name val="Calibri"/></font>`
      );
    }
    let fi = 0;
    if (k.fill) {
      if (!fillIdx.has(k.fill)) {
        fillIdx.set(k.fill, fills.length);
        fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="${k.fill}"/><bgColor indexed="64"/></patternFill></fill>`);
      }
      fi = fillIdx.get(k.fill);
    }
    const align = k.align ? `<alignment horizontal="${k.align}"/>` : "";
    return `<xf numFmtId="${nf}" fontId="${fontIdx.get(fkey)}" fillId="${fi}" borderId="0" xfId="0"${nf ? ` applyNumberFormat="1"` : ""}${fi ? ` applyFill="1"` : ""} applyFont="1"${align ? ` applyAlignment="1">${align}</xf>` : "/>"}`;
  });
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` + (numFmts.length ? `<numFmts count="${numFmts.length}">${numFmts.join("")}</numFmts>` : "") + `<fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="${fills.length}">${fills.join("")}</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const sharedXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${shared.length}" uniqueCount="${shared.length}">` + shared.map((s) => `<si><t xml:space="preserve">${xmlEsc(s)}</t></si>`).join("") + `</sst>`;
  const safeName = (sheetName.replace(/[\\/?*[\]:]/g, " ").trim() || "Sheet1").slice(0, 31);
  const files = {
    "[Content_Types].xml": strToU8(
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>`
    ),
    "_rels/.rels": strToU8(
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    ),
    "xl/workbook.xml": strToU8(
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(safeName)}" sheetId="1" r:id="rId1"/></sheets>` + (rows.length > 1 ? `<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${xmlEsc(safeName.replace(/'/g, "''"))}'!$A$1:$${lastRef.replace(/(\d+)$/, "$$$1")}</definedName></definedNames>` : "") + `<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`
    ),
    "xl/_rels/workbook.xml.rels": strToU8(
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`
    ),
    "xl/worksheets/sheet1.xml": strToU8(sheet),
    "xl/styles.xml": strToU8(stylesXml),
    "xl/sharedStrings.xml": strToU8(sharedXml)
  };
  return { bytes: zipSync(files, { level: 6 }), notes: [...notes] };
}
function attr(tag, name) {
  const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
  return m ? xmlUnesc(m[1]) : null;
}
function textRuns(xml) {
  let out = "";
  const re = /<t(?:\s[^>]*)?>([\s\S]*?)<\/t>|<t(?:\s[^>]*)?\/>/g;
  let m;
  while (m = re.exec(xml)) out += xmlUnesc(m[1] ?? "");
  return out;
}
var BUILTIN_DATE_FMTS = /* @__PURE__ */ new Set([14, 15, 16, 17, 18, 19, 20, 21, 22, 45, 46, 47, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 50, 51, 52, 53, 54, 55, 56, 57, 58]);
function xlsxSheetNames(bytes) {
  const files = unzipSync(bytes, { filter: (f) => f.name === "xl/workbook.xml" });
  const wb = files["xl/workbook.xml"] ? strFromU8(files["xl/workbook.xml"]) : "";
  return [...wb.matchAll(/<sheet\s[^>]*>/g)].map((m) => attr(m[0], "name") ?? "Sheet");
}
function xlsxToGrid(bytes, sheetIndex = 0, notesOut = (k) => k) {
  const files = unzipSync(bytes);
  const read = (p) => files[p] ? strFromU8(files[p]) : "";
  const notes = /* @__PURE__ */ new Set();
  const wb = read("xl/workbook.xml");
  const sheets = [...wb.matchAll(/<sheet\s[^>]*>/g)].map((m) => ({ name: attr(m[0], "name") ?? "Sheet", rid: attr(m[0], "r:id") }));
  if (sheets.length > 1) notes.add(notesOut("x.note_sheets", sheets.length));
  const sheet = sheets[sheetIndex] ?? sheets[0];
  const rels = read("xl/_rels/workbook.xml.rels");
  let target = "worksheets/sheet1.xml";
  if (sheet?.rid) {
    const rel = [...rels.matchAll(/<Relationship\s[^>]*>/g)].map((m) => m[0]).find((t2) => attr(t2, "Id") === sheet.rid);
    const tg = rel ? attr(rel, "Target") : null;
    if (tg) target = tg.replace(/^\/?xl\//, "");
  }
  const xml = read("xl/" + target);
  const shared = [...read("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => textRuns(m[1]));
  const stylesXml = read("xl/styles.xml");
  const customFmts = /* @__PURE__ */ new Map();
  for (const m of stylesXml.matchAll(/<numFmt\s[^>]*>/g)) customFmts.set(+(attr(m[0], "numFmtId") ?? 0), attr(m[0], "formatCode") ?? "");
  const fontsXml = /<fonts[^>]*>([\s\S]*?)<\/fonts>/.exec(stylesXml)?.[1] ?? "";
  const fonts = [...fontsXml.matchAll(/<font>([\s\S]*?)<\/font>|<font\/>/g)].map((m) => {
    const f = m[1] ?? "";
    const rgb = /<color\s[^>]*rgb="([0-9A-Fa-f]{8})"/.exec(f)?.[1];
    return { bold: /<b\/>|<b\s/.test(f), color: rgb && rgb.slice(2).toUpperCase() !== "000000" ? "#" + rgb.slice(2).toUpperCase() : void 0 };
  });
  const fillsXml = /<fills[^>]*>([\s\S]*?)<\/fills>/.exec(stylesXml)?.[1] ?? "";
  const fills = [...fillsXml.matchAll(/<fill>([\s\S]*?)<\/fill>/g)].map((m) => {
    if (!/patternType="solid"/.test(m[1])) return void 0;
    const rgb = /<fgColor\s[^>]*rgb="([0-9A-Fa-f]{8})"/.exec(m[1])?.[1];
    if (!rgb && /<fgColor\s[^>]*theme=/.test(m[1])) notes.add(notesOut("x.note_theme_colors"));
    return rgb ? "#" + rgb.slice(2).toUpperCase() : void 0;
  });
  const xfsXml = /<cellXfs[^>]*>([\s\S]*?)<\/cellXfs>/.exec(stylesXml)?.[1] ?? "";
  const xfs = [...xfsXml.matchAll(/<xf\s[^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g)].map((m) => {
    const id = +(attr(m[0], "numFmtId") ?? 0);
    const code = customFmts.get(id) ?? "";
    const isDate = BUILTIN_DATE_FMTS.has(id) || /[ymd]/i.test(code.replace(/"[^"]*"|\[[^\]]*\]/g, "")) && !/0/.test(code.replace(/"[^"]*"/g, ""));
    const isPct = id === 9 || id === 10 || /%/.test(code);
    const font = fonts[+(attr(m[0], "fontId") ?? 0)];
    const fill = fills[+(attr(m[0], "fillId") ?? 0)];
    return { isDate, isPct, bold: !!font?.bold, fg: font?.color, bg: fill };
  });
  const rows = [];
  const styles = [];
  if (/<mergeCell\s/.test(xml)) notes.add(notesOut("x.note_merged"));
  if (/<conditionalFormatting/.test(xml)) notes.add(notesOut("x.note_cond"));
  if (/<dataValidation\s/.test(xml)) notes.add(notesOut("x.note_validation"));
  if (Object.keys(files).some((f) => /^xl\/(charts|drawings|media)\//.test(f))) notes.add(notesOut("x.note_drawings"));
  if (Object.keys(files).some((f) => /^xl\/comments/.test(f) || /^xl\/threadedComments/.test(f))) notes.add(notesOut("x.note_comments"));
  for (const rm of xml.matchAll(/<row\s[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const r = +(attr(rm[0].slice(0, rm[0].indexOf(">") + 1), "r") ?? rows.length + 1) - 1;
    if (r > 1e5) break;
    for (const cm of (rm[1] ?? "").matchAll(/<c\s[^>]*?(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const open = cm[0].slice(0, cm[0].indexOf(">") + 1);
      const ref = attr(open, "r") ?? "";
      const mm = /^([A-Z]+)(\d+)$/.exec(ref);
      const c = mm ? colIndex(mm[1]) : 0;
      const row = mm ? +mm[2] - 1 : r;
      if (c > 16383) continue;
      const t2 = attr(open, "t");
      const s = +(attr(open, "s") ?? 0);
      const inner = cm[1] ?? "";
      const f = /<f(?:\s[^>]*)?>([\s\S]*?)<\/f>/.exec(inner)?.[1];
      const fShared = /<f\s[^>]*t="shared"[^>]*\/>/.test(inner);
      const v = /<v>([\s\S]*?)<\/v>/.exec(inner)?.[1];
      let text = "";
      if (t2 === "s") text = shared[+(v ?? -1)] ?? "";
      else if (t2 === "inlineStr") text = textRuns(inner);
      else if (t2 === "b") text = v === "1" ? "TRUE" : "FALSE";
      else if (t2 === "e") text = xmlUnesc(v ?? "#N/A");
      else if (t2 === "str") text = xmlUnesc(v ?? "");
      else if (v != null) {
        const num2 = Number(v);
        const xf2 = xfs[s];
        if (xf2?.isDate && isFinite(num2)) text = serialToIso(num2);
        else if (xf2?.isPct && isFinite(num2)) text = `${Number((num2 * 100).toPrecision(12))}%`;
        else text = isFinite(num2) ? String(Number(num2.toPrecision(15))) : xmlUnesc(v);
      }
      if (f != null && f !== "") {
        text = "=" + xmlUnesc(f).replace(/"([^"]*)"/g, "'$1'");
      } else if (fShared) {
        notes.add(notesOut("x.note_shared_formula"));
      }
      while (rows.length <= row) {
        rows.push([]);
        styles.push([]);
      }
      rows[row][c] = text.replace(/\r?\n/g, "<br>").replace(/\|/g, "\\|");
      const xf = xfs[s];
      if (xf && (xf.bg || xf.fg || xf.bold)) styles[row][c] = { bg: xf.bg, fg: xf.fg, bold: xf.bold || void 0 };
    }
  }
  const width = Math.max(1, ...rows.map((r) => r.length));
  for (let i = 0; i < rows.length; i++) {
    rows[i] = Array.from({ length: width }, (_, c) => rows[i][c] ?? "");
    styles[i] = Array.from({ length: width }, (_, c) => styles[i]?.[c]);
  }
  while (rows.length && rows[rows.length - 1].every((x) => x === "")) {
    rows.pop();
    styles.pop();
  }
  return { name: sheet?.name ?? "Sheet1", rows, styles, notes: [...notes] };
}
function decodeText(bytes) {
  if (bytes[0] === 255 && bytes[1] === 254) return { text: new TextDecoder("utf-16le").decode(bytes.subarray(2)), encoding: "UTF-16LE" };
  if (bytes[0] === 254 && bytes[1] === 255) return { text: new TextDecoder("utf-16be").decode(bytes.subarray(2)), encoding: "UTF-16BE" };
  const body = bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191 ? bytes.subarray(3) : bytes;
  try {
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(body), encoding: "UTF-8" };
  } catch {
    try {
      return { text: new TextDecoder("shift_jis").decode(bytes), encoding: "Shift_JIS" };
    } catch {
      return { text: new TextDecoder("utf-8").decode(body), encoding: "UTF-8" };
    }
  }
}
function rowsToDelimited(rows, sep, bom = true) {
  const q = (v) => sep === "," ? /[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v : v.replace(/[\t\r\n]+/g, " ");
  const body = rows.map((r) => r.map(q).join(sep)).join("\r\n");
  return (bom && sep === "," ? "\uFEFF" : "") + body + "\r\n";
}
function exportText(raw) {
  const p = parseCellContent(raw);
  return normalizeText(splitEmphasis(p.inner).core.replace(/<br\s*\/?>/gi, "\n")).replace(/\\\|/g, "|").trim();
}
function parseDelimited2(text, sep) {
  const out = [];
  let row = [];
  let field = "";
  let quoted = false;
  let i = 0;
  const src = text.replace(/^\uFEFF/, "");
  while (i < src.length) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        quoted = false;
        i++;
        continue;
      }
      field += ch;
      i++;
      continue;
    }
    if (ch === '"' && field === "") {
      quoted = true;
      i++;
    } else if (ch === sep) {
      row.push(field);
      field = "";
      i++;
    } else if (ch === "\r" || ch === "\n") {
      row.push(field);
      out.push(row);
      row = [];
      field = "";
      i += ch === "\r" && src[i + 1] === "\n" ? 2 : 1;
    } else {
      field += ch;
      i++;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    out.push(row);
  }
  return out.filter((r) => r.some((c) => c.trim() !== ""));
}

// src/enhanced/features.ts
var DEFAULT_ENHANCED = {
  units: DEFAULT_UNITS.join(", "),
  validationWarn: true
};
var UPSTREAM_ID = "powertables";
var CHART_LANG = "pte-chart";
var EnhancedFeatures = class {
  constructor(host) {
    this.host = host;
    /** Lines of other notes, for [Note]ID!A1 references, keyed by path. */
    this.noteCache = /* @__PURE__ */ new Map();
    this.pendingReads = /* @__PURE__ */ new Set();
    /** Which open notes asked for which other notes, to recalc them when those change. */
    this.dependents = /* @__PURE__ */ new Map();
    this.activeSource = "";
    this.lastViolation = "";
  }
  get app() {
    return this.host.app;
  }
  install() {
    const plugin = this.host.plugin;
    this.applyUnits();
    this.installResolver();
    this.registerCommands();
    plugin.registerMarkdownCodeBlockProcessor(CHART_LANG, (src, el2, ctx) => this.renderChartBlock(src, el2, ctx));
    plugin.app.workspace.onLayoutReady(() => this.checkConflict());
    const warn = (0, import_obsidian.debounce)((editor, path) => this.checkValidationAtCursor(editor, path), 900, true);
    plugin.registerEvent(
      plugin.app.workspace.on("editor-change", (editor, info) => {
        if (this.host.settings.validationWarn && info.file) warn(editor, info.file.path);
      })
    );
    plugin.registerEvent(
      plugin.app.vault.on("modify", (f) => {
        if (!(f instanceof import_obsidian.TFile) || f.extension !== "md") return;
        if (this.noteCache.has(f.path)) {
          this.noteCache.delete(f.path);
          for (const dep of this.dependents.get(f.path) ?? []) this.host.scheduleRecalc(dep, 800);
        }
      })
    );
    plugin.registerEvent(
      plugin.app.vault.on("rename", (f, old) => {
        this.noteCache.delete(old);
        this.dependents.delete(old);
      })
    );
    plugin.register(() => setNoteTableResolver(null));
  }
  applyUnits() {
    const list2 = parseUnitSetting(this.host.settings.units);
    setUnitRegistry(list2.length ? list2 : DEFAULT_UNITS);
  }
  /* ---------------- conflict notice ---------------- */
  checkConflict() {
    const plugins = this.app.plugins;
    if (plugins?.enabledPlugins?.has(UPSTREAM_ID)) new import_obsidian.Notice(t("e.conflict_notice"), 2e4);
  }
  /* ---------------- cross-note references ---------------- */
  /** Formulas evaluate synchronously, so another note's text has to be in
   *  memory already. A miss starts a read and answers #REF! for now; once the
   *  read lands, the note that asked is recalculated. */
  installResolver() {
    setNoteTableResolver((note, id) => {
      const file = this.findNote(note);
      if (!file) return null;
      const requester = this.activeSource || this.app.workspace.getActiveFile()?.path || "";
      if (requester && requester !== file.path) {
        let set = this.dependents.get(file.path);
        if (!set) this.dependents.set(file.path, set = /* @__PURE__ */ new Set());
        set.add(requester);
      }
      const cached = this.noteCache.get(file.path);
      if (!cached || cached.mtime !== file.stat.mtime) {
        if (!this.pendingReads.has(file.path)) {
          this.pendingReads.add(file.path);
          void this.app.vault.cachedRead(file).then((text) => {
            this.pendingReads.delete(file.path);
            this.noteCache.set(file.path, { mtime: file.stat.mtime, lines: text.split("\n") });
            if (requester) this.host.scheduleRecalc(requester, 50);
          });
        }
        if (!cached) return null;
      }
      const lines = cached.lines;
      const tbl = listTables(lines).find((x) => x.id === id);
      if (!tbl) return null;
      return tableGrid(lines, tbl.start)?.rows ?? null;
    });
  }
  findNote(name) {
    const src = this.activeSource || this.app.workspace.getActiveFile()?.path || "";
    const f = this.app.metadataCache.getFirstLinkpathDest(name, src);
    return f instanceof import_obsidian.TFile ? f : null;
  }
  /* ---------------- commands ---------------- */
  registerCommands() {
    const p = this.host.plugin;
    p.addCommand({ id: "pte-table-id", icon: "tag", name: t("e.cmd_table_id"), callback: () => this.openTableIdModal() });
    p.addCommand({ id: "pte-validation", icon: "shield-check", name: t("e.cmd_validation"), callback: () => this.openValidationModal() });
    p.addCommand({ id: "pte-check-validation", icon: "list-checks", name: t("e.cmd_check_validation"), callback: () => this.reportViolations() });
    p.addCommand({ id: "pte-cell-style", icon: "type", name: t("e.cmd_cell_style"), callback: () => this.openCellStyleModal() });
    p.addCommand({ id: "pte-clear-formats", icon: "eraser", name: t("e.cmd_clear_formats"), callback: () => void this.clearFormats() });
    p.addCommand({ id: "pte-insert-chart", icon: "bar-chart-3", name: t("e.cmd_insert_chart"), callback: () => this.openChartModal(null) });
    p.addCommand({ id: "pte-freeze", icon: "pin", name: t("e.cmd_freeze"), callback: () => this.openFreezeMenu() });
    p.addCommand({ id: "pte-hide-column", icon: "eye-off", name: t("e.cmd_hide_column"), callback: () => void this.hideColumn() });
    p.addCommand({ id: "pte-show-columns", icon: "eye", name: t("e.cmd_show_columns"), callback: () => void this.showAllColumns() });
    p.addCommand({ id: "pte-recalc", icon: "refresh-cw", name: t("e.cmd_recalc"), callback: () => this.recalcActive() });
    p.addCommand({ id: "pte-export-xlsx", icon: "file-spreadsheet", name: t("e.cmd_export_xlsx"), callback: () => void this.exportTable("xlsx") });
    p.addCommand({ id: "pte-export-csv", icon: "file-down", name: t("e.cmd_export_csv"), callback: () => void this.exportTable("csv") });
    p.addCommand({ id: "pte-export-tsv", icon: "file-down", name: t("e.cmd_export_tsv"), callback: () => void this.exportTable("tsv") });
    p.addCommand({ id: "pte-import-file", icon: "file-up", name: t("e.cmd_import_file"), callback: () => this.importFile() });
  }
  target() {
    const tg = this.host.resolveTarget();
    if (!tg) new import_obsidian.Notice(t("e.no_table"));
    return tg;
  }
  linesOf(tg) {
    const ed = tg.editor ?? this.activeEditor();
    return ed ? ed.getValue().split("\n") : null;
  }
  activeEditor() {
    return this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView)?.editor ?? null;
  }
  recalcActive() {
    const f = this.app.workspace.getActiveFile();
    if (!f) return;
    this.noteCache.clear();
    this.host.clockRefreshOnce = true;
    this.host.scheduleRecalc(f.path, 0);
    new import_obsidian.Notice(t("e.recalc_done"));
  }
  /* ---------------- right-click menu ---------------- */
  fillMenu(sub, run) {
    const item = (title, icon, fn) => sub.addItem((i) => i.setTitle(title).setIcon(icon).onClick(() => run(fn)));
    item(t("e.cmd_cell_style"), "type", () => this.openCellStyleModal());
    item(t("e.cmd_clear_formats"), "eraser", () => this.clearFormats());
    sub.addSeparator();
    item(t("e.cmd_validation"), "shield-check", () => this.openValidationModal());
    item(t("e.cmd_check_validation"), "list-checks", () => this.reportViolations());
    sub.addSeparator();
    item(t("e.cmd_table_id"), "tag", () => this.openTableIdModal());
    item(t("e.cmd_freeze"), "pin", () => this.openFreezeMenu());
    item(t("e.cmd_hide_column"), "eye-off", () => this.hideColumn());
    item(t("e.cmd_show_columns"), "eye", () => this.showAllColumns());
    sub.addSeparator();
    item(t("e.cmd_insert_chart"), "bar-chart-3", () => this.openChartModal(null));
    item(t("e.cmd_export_xlsx"), "file-spreadsheet", () => this.exportTable("xlsx"));
    item(t("e.cmd_export_csv"), "file-down", () => this.exportTable("csv"));
    item(t("e.cmd_recalc"), "refresh-cw", () => this.recalcActive());
  }
  /* ---------------- frozen / hidden columns ---------------- */
  openFreezeMenu() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const cur = tableViewAt(lines, tableBounds(lines, tg.line).start).freeze;
    const m = new import_obsidian.Modal(this.app);
    m.titleEl.setText(t("e.freeze_title"));
    m.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.freeze_help") });
    new import_obsidian.Setting(m.contentEl).setName(t("e.freeze_count")).addDropdown((d) => {
      d.addOption("0", t("e.freeze_none"));
      for (let n = 1; n <= 5; n++) d.addOption(String(n), t("e.freeze_n", n, colLetterOf(n - 1)));
      d.setValue(String(cur)).onChange(async (v) => {
        m.close();
        await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { freeze: +v }));
      });
    });
    m.open();
  }
  async hideColumn() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const cur = tableViewAt(lines, tableBounds(lines, tg.line).start).hide;
    const plan = await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { hide: [...cur, tg.col] }));
    if (plan) new import_obsidian.Notice(t("e.column_hidden", colLetterOf(tg.col)));
    else new import_obsidian.Notice(t("e.cannot_hide_all"));
  }
  async showAllColumns() {
    const tg = this.target();
    if (!tg) return;
    await this.host.runPlan(tg, (ls) => planSetTableView(ls, tg, { hide: [] }));
  }
  /* ---------------- table name ---------------- */
  openTableIdModal() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const { start } = tableBounds(lines, tg.line);
    const current2 = tableIdAt(lines, start) ?? "";
    const others = listTables(lines).filter((x) => x.start !== start && x.id).map((x) => x.id);
    new TableIdModal(this.app, current2, others, async (id) => {
      await this.host.runPlan(tg, (ls) => planSetTableId(ls, tg, id));
    }).open();
  }
  /* ---------------- input rules ---------------- */
  openValidationModal() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const spec = validationAt(lines, tg);
    new ValidationModal(this.app, spec, async (next) => {
      await this.host.runPlan(tg, (ls) => planSetValidation(ls, tg, next));
    }).open();
  }
  checkValidationAtCursor(editor, path) {
    const cur = editor.getCursor();
    const lines = editor.getValue().split("\n");
    const r = parseRow(lines[cur.line] ?? "");
    if (!r || r.isDelim) return;
    const before = lines[cur.line].slice(0, cur.ch).replace(/\\\|/g, "");
    const col = Math.max(0, (before.match(/\|/g)?.length ?? 1) - 1);
    const v = validateCell(lines, cur.line, col);
    const key = v ? `${path}:${cur.line}:${col}:${v.message}` : "";
    if (v && key !== this.lastViolation) new import_obsidian.Notice(t("e.validation_warn", v.message), 6e3);
    this.lastViolation = key;
  }
  reportViolations() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const list2 = tableViolations(lines, tg.line);
    new ViolationsModal(this.app, list2, (line) => {
      const ed = tg.editor ?? this.activeEditor();
      ed?.setCursor({ line, ch: 0 });
      ed?.scrollIntoView({ from: { line, ch: 0 }, to: { line, ch: 0 } }, true);
    }).open();
  }
  /* ---------------- cell style ---------------- */
  openCellStyleModal() {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const r = parseRow(lines[tg.line] ?? "");
    const css = r && !r.isDelim ? parseCellContent(r.pieces[tg.col + 1] ?? "").css ?? "" : "";
    new CellStyleModal(this.app, css, this.host.uiScope, async (props, scope) => {
      await this.host.runPlan(tg, (ls) => planCellCss(ls, tg, props, scope));
    }).open();
  }
  async clearFormats() {
    const tg = this.target();
    if (!tg) return;
    const plan = await this.host.runPlan(tg, (ls) => planClearFormats(ls, tg, this.host.uiScope));
    if (plan) new import_obsidian.Notice(t("e.formats_cleared"));
  }
  /* ---------------- charts ---------------- */
  /** Read the table a chart points at. An empty table name means the nearest
   *  table above the chart block. */
  async chartGrid(spec, sourcePath, blockLine) {
    const ref = parseTableRef(spec.table);
    let file;
    if (ref.note) {
      const f = this.app.metadataCache.getFirstLinkpathDest(ref.note, sourcePath);
      file = f instanceof import_obsidian.TFile ? f : null;
      if (!file) return { error: t("c.err_note", ref.note) };
    } else {
      const f = this.app.vault.getAbstractFileByPath(sourcePath);
      file = f instanceof import_obsidian.TFile ? f : null;
      if (!file) return { error: t("c.err_note", sourcePath) };
    }
    const lines = (await this.app.vault.cachedRead(file)).split("\n");
    const tables = listTables(lines);
    let tbl = ref.id ? tables.find((x) => x.id === ref.id) : void 0;
    if (!ref.id) {
      const above = tables.filter((x) => blockLine == null || x.end < blockLine);
      tbl = above[above.length - 1] ?? tables[0];
    }
    if (!tbl) return { error: ref.id ? t("c.err_table", ref.id) : t("c.err_no_table") };
    const g = tableGrid(lines, tbl.start);
    if (!g || !g.rows.length) return { error: t("c.err_no_table") };
    return { rows: g.rows, deps: [file.path] };
  }
  renderChartBlock(src, el2, ctx) {
    const child = new ChartBlock(el2, this, src, ctx);
    ctx.addChild(child);
  }
  async drawChart(container, spec, sourcePath, blockLine) {
    container.empty();
    const got = await this.chartGrid(spec, sourcePath, blockLine);
    if ("error" in got) {
      container.createDiv({ cls: "pte-chart-error", text: got.error });
      return { deps: [], svg: null };
    }
    const model = buildModel(got.rows, spec, (k, ...p) => t(k, ...p));
    const tree = chartTree(model);
    const svgEl = toSvgElement(tree);
    svgEl.style.maxWidth = `${spec.width}px`;
    container.appendChild(svgEl);
    for (const w of model.warnings) container.createDiv({ cls: "pte-chart-warn", text: w });
    return { deps: got.deps, svg: toSvgString(tree) };
  }
  /** Open the chart dialog: `existing` edits a block in place, null inserts
   *  a new block below the table at the cursor. */
  openChartModal(existing) {
    let spec;
    let sourcePath;
    let write;
    if (existing) {
      spec = existing.spec;
      sourcePath = existing.sourcePath;
      write = existing.replace;
    } else {
      const view = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
      const editor = view?.editor;
      const file = view?.file;
      if (!editor || !file) {
        new import_obsidian.Notice(t("e.no_table"));
        return;
      }
      sourcePath = file.path;
      const lines = editor.getValue().split("\n");
      const cur = editor.getCursor().line;
      const inTable = parseRow(lines[cur] ?? "") != null;
      spec = { ...DEFAULT_SPEC, y: [...DEFAULT_SPEC.y], y2: [], lines: [], colors: [], refLines: [], extra: [] };
      let insertAt = cur + 1;
      if (inTable) {
        const b = tableBounds(lines, cur);
        insertAt = b.end + 1;
        let id = tableIdAt(lines, b.start);
        if (!id) {
          const taken = new Set(listTables(lines).map((x) => x.id));
          let n = 1;
          while (taken.has(`table${n}`)) n++;
          id = `table${n}`;
          const plan = planSetTableId(lines, { line: cur, col: 0, expect: null }, id);
          if (plan) {
            editor.transaction({
              changes: plan.edits.map((e) => ({ from: { line: e.line, ch: 0 }, to: { line: e.line, ch: lines[e.line].length }, text: e.text }))
            });
          }
        }
        spec.table = id;
        const head = tableGrid(editor.getValue().split("\n"), b.start)?.rows[0] ?? [];
        if (head.length > 2) spec.y = head.slice(1, Math.min(head.length, 4)).map((_, i) => String.fromCharCode(66 + i));
      } else {
        const ids = listTables(lines).map((x) => x.id).filter((x) => !!x);
        spec.table = ids[0] ?? "";
      }
      write = async (text) => {
        const ls = editor.getValue().split("\n");
        const at = Math.min(insertAt, ls.length);
        const pos = at >= ls.length ? { line: ls.length - 1, ch: ls[ls.length - 1].length } : { line: at, ch: 0 };
        const block = (at >= ls.length ? "\n" : "") + "\n" + text + "\n" + (at >= ls.length ? "" : "\n");
        editor.replaceRange(block, pos);
      };
    }
    new ChartModal(this, spec, sourcePath, async (next) => {
      await write("```" + CHART_LANG + "\n" + formatChartSpec(next) + "\n```");
    }).open();
  }
  /* ---------------- file export ---------------- */
  tableRawRows(lines, line) {
    const b = tableBounds(lines, line);
    if (b.delimIdx < 0) return null;
    const rows = [];
    for (let i = b.start; i <= b.end; i++) {
      const r = parseRow(lines[i]);
      if (!r || r.isDelim) continue;
      rows.push(r.pieces.slice(1, r.cellCount + 1));
    }
    return rows;
  }
  async exportTable(kind) {
    const tg = this.target();
    if (!tg) return;
    const lines = this.linesOf(tg);
    if (!lines) return;
    const raw = this.tableRawRows(lines, tg.line);
    if (!raw) return;
    const b = tableBounds(lines, tg.line);
    const id = tableIdAt(lines, b.start) ?? "table";
    const note = tg.path.replace(/\.md$/, "");
    const base = `${note}-${id}`;
    let path;
    let notes = [];
    if (kind === "xlsx") {
      const res = gridToXlsx(raw, id, (k, ...p) => t(k, ...p));
      notes = res.notes;
      path = await this.freePath(base, "xlsx");
      await this.app.vault.createBinary(path, res.bytes.buffer.slice(res.bytes.byteOffset, res.bytes.byteOffset + res.bytes.byteLength));
    } else {
      const text = rowsToDelimited(
        raw.map((r) => r.map(exportText)),
        kind === "csv" ? "," : "	"
      );
      path = await this.freePath(base, kind);
      await this.app.vault.create(path, text);
      if (raw.some((r) => r.some((c) => /class="ptb/.test(c)))) notes.push(t("x.note_text_only"));
    }
    showReport(this.app, t("x.exported", path), notes);
  }
  async freePath(base, ext) {
    let p = (0, import_obsidian.normalizePath)(`${base}.${ext}`);
    let n = 2;
    while (await this.app.vault.adapter.exists(p)) p = (0, import_obsidian.normalizePath)(`${base} ${n++}.${ext}`);
    return p;
  }
  /* ---------------- file import ---------------- */
  importFile() {
    const editor = this.activeEditor();
    if (!editor) {
      new import_obsidian.Notice(t("e.open_note_first"));
      return;
    }
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,.tsv,.txt,.xlsx";
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (!file) return;
      void file.arrayBuffer().then((buf) => this.importBytes(editor, file.name, new Uint8Array(buf)));
    });
    input.click();
  }
  importBytes(editor, name, bytes) {
    let rows;
    let styles = [];
    const notes = [];
    try {
      if (/\.xlsx$/i.test(name)) {
        const names = xlsxSheetNames(bytes);
        const sheet = xlsxToGrid(bytes, 0, (k, ...p) => t(k, ...p));
        rows = sheet.rows;
        styles = sheet.styles;
        notes.push(...sheet.notes);
        if (names.length > 1) notes.push(t("x.imported_sheet", sheet.name));
      } else {
        const { text, encoding } = decodeText(bytes);
        if (encoding !== "UTF-8") notes.push(t("x.encoding", encoding));
        const sep = /\.tsv$/i.test(name) || text.split("	").length > text.split(",").length && !/\.csv$/i.test(name) ? "	" : ",";
        rows = parseDelimited2(text, sep);
      }
    } catch (e) {
      new import_obsidian.Notice(t("x.import_failed", String(e.message ?? e)));
      return;
    }
    if (!rows.length) {
      new import_obsidian.Notice(t("x.import_empty"));
      return;
    }
    const width = Math.max(...rows.map((r) => r.length));
    const cell = (r, c) => {
      const v = (rows[r][c] ?? "").replace(/\r?\n/g, "<br>").replace(/\\\|/g, "|").replace(/\|/g, "\\|");
      const s = styles[r]?.[c];
      if (!s) return v;
      const inner = s.bold && v && r > 0 ? `**${v}**` : v;
      return buildCellContent(inner, s.bg ?? null, s.fg ?? null);
    };
    const lines = [];
    for (let r = 0; r < rows.length; r++) {
      lines.push("| " + Array.from({ length: width }, (_, c) => cell(r, c)).join(" | ") + " |");
      if (r === 0) lines.push("|" + Array.from({ length: width }, () => " --- ").join("|") + "|");
    }
    const cur = editor.getCursor();
    const lead = cur.ch > 0 || (editor.getLine(cur.line) ?? "").trim() ? "\n\n" : "";
    editor.replaceRange(lead + lines.join("\n") + "\n", cur);
    showReport(this.app, t("x.imported", rows.length - 1, width), notes);
  }
};
function showReport(app, title, notes) {
  if (!notes.length) {
    new import_obsidian.Notice(title);
    return;
  }
  const m = new import_obsidian.Modal(app);
  m.titleEl.setText(title);
  m.contentEl.createEl("p", { text: t("x.report_intro") });
  const ul = m.contentEl.createEl("ul");
  for (const n of notes) ul.createEl("li", { text: n });
  new import_obsidian.Setting(m.contentEl).addButton((b) => b.setButtonText(t("m.ok")).setCta().onClick(() => m.close()));
  m.open();
}
var ChartBlock = class extends import_obsidian.MarkdownRenderChild {
  constructor(el2, fx, src, ctx) {
    super(el2);
    this.fx = fx;
    this.src = src;
    this.ctx = ctx;
    this.deps = /* @__PURE__ */ new Set();
    this.svg = null;
    this.spec = parseChartSpec(src);
  }
  onload() {
    const el2 = this.containerEl;
    el2.addClass("pte-chart");
    const bar = el2.createDiv({ cls: "pte-chart-bar" });
    const body = el2.createDiv({ cls: "pte-chart-body" });
    const btn = (icon, label, run) => {
      const b = bar.createEl("button", { cls: "clickable-icon", attr: { "aria-label": label, title: label } });
      (0, import_obsidian.setIcon)(b, icon);
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        run();
      });
    };
    btn("pencil", t("c.edit"), () => this.edit());
    btn("copy", t("c.copy_svg"), () => {
      if (this.svg) void navigator.clipboard.writeText(standaloneSvg(this.svg)).then(() => new import_obsidian.Notice(t("c.copied")));
    });
    btn("download", t("c.save_svg"), () => void this.saveSvg());
    btn("refresh-cw", t("c.refresh"), () => void this.draw(body));
    const redraw = (0, import_obsidian.debounce)(() => void this.draw(body), 500, true);
    this.registerEvent(
      this.fx.app.vault.on("modify", (f) => {
        if (f instanceof import_obsidian.TFile && this.deps.has(f.path)) redraw();
      })
    );
    void this.draw(body);
  }
  blockLine() {
    return this.ctx.getSectionInfo(this.containerEl)?.lineStart ?? null;
  }
  async draw(body) {
    const res = await this.fx.drawChart(body, this.spec, this.ctx.sourcePath, this.blockLine());
    this.deps = new Set(res.deps);
    this.svg = res.svg;
  }
  edit() {
    const info = this.ctx.getSectionInfo(this.containerEl);
    const path = this.ctx.sourcePath;
    this.fx.openChartModal({
      spec: parseChartSpec(this.src),
      sourcePath: path,
      replace: async (text) => {
        const file = this.fx.app.vault.getAbstractFileByPath(path);
        if (!(file instanceof import_obsidian.TFile) || !info) return;
        await this.fx.app.vault.process(file, (data) => {
          const lines = data.split("\n");
          if (!/^\s*(```|~~~)\s*pte-chart/.test(lines[info.lineStart] ?? "")) return data;
          lines.splice(info.lineStart, info.lineEnd - info.lineStart + 1, ...text.split("\n"));
          return lines.join("\n");
        });
      }
    });
  }
  async saveSvg() {
    if (!this.svg) return;
    const base = this.ctx.sourcePath.replace(/\.md$/, "") + "-chart";
    let p = (0, import_obsidian.normalizePath)(`${base}.svg`);
    let n = 2;
    while (await this.fx.app.vault.adapter.exists(p)) p = (0, import_obsidian.normalizePath)(`${base} ${n++}.svg`);
    await this.fx.app.vault.create(p, standaloneSvg(this.svg));
    new import_obsidian.Notice(t("c.saved", p));
  }
};
var TableIdModal = class extends import_obsidian.Modal {
  constructor(app, value, taken, onDone) {
    super(app);
    this.value = value;
    this.taken = taken;
    this.onDone = onDone;
  }
  onOpen() {
    this.titleEl.setText(t("e.table_id_title"));
    this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.table_id_help") });
    const err2 = this.contentEl.createDiv({ cls: "pte-error" });
    new import_obsidian.Setting(this.contentEl).setName(t("e.table_id")).addText((tx) => {
      tx.setValue(this.value).setPlaceholder("sales").onChange((v) => {
        this.value = v.trim();
        err2.setText(this.problem() ?? "");
      });
      tx.inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") void this.commit();
      });
      window.setTimeout(() => tx.inputEl.focus(), 0);
    });
    if (this.taken.length) this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.table_id_taken_list", this.taken.join(", ")) });
    new import_obsidian.Setting(this.contentEl).addButton(
      (b) => b.setButtonText(t("e.remove_id")).onClick(async () => {
        this.close();
        await this.onDone(null);
      })
    ).addButton((b) => b.setButtonText(t("m.save")).setCta().onClick(() => void this.commit()));
  }
  problem() {
    if (!this.value) return null;
    if (!isValidTableId(this.value)) return t("e.table_id_invalid");
    if (this.taken.includes(this.value)) return t("e.table_id_taken");
    return null;
  }
  async commit() {
    if (this.problem()) return;
    this.close();
    await this.onDone(this.value || null);
  }
};
var VAL_TYPES = ["any", "int", "dec", "date", "list", "check", "text"];
var ValidationModal = class extends import_obsidian.Modal {
  constructor(app, spec, onDone) {
    super(app);
    this.onDone = onDone;
    this.spec = spec ? { ...spec } : { type: "any" };
  }
  onOpen() {
    this.titleEl.setText(t("e.validation_title"));
    this.contentEl.createEl("p", { cls: "setting-item-description", text: t("e.validation_help") });
    const body = this.contentEl.createDiv();
    const draw = () => {
      body.empty();
      const s = this.spec;
      new import_obsidian.Setting(body).setName(t("e.val_type")).addDropdown((d) => {
        for (const v of VAL_TYPES) d.addOption(v, t(`e.val_type_${v}`));
        d.setValue(s.type).onChange((v) => {
          s.type = v;
          draw();
        });
      });
      if (s.type === "int" || s.type === "dec" || s.type === "date") {
        const ph = s.type === "date" ? "2026-01-01" : "0";
        new import_obsidian.Setting(body).setName(t("e.val_min")).addText((x) => x.setPlaceholder(ph).setValue(s.min ?? "").onChange((v) => s.min = v.trim() || void 0));
        new import_obsidian.Setting(body).setName(t("e.val_max")).addText((x) => x.setPlaceholder(ph).setValue(s.max ?? "").onChange((v) => s.max = v.trim() || void 0));
      }
      if (s.type === "text" || s.type === "any") {
        new import_obsidian.Setting(body).setName(t("e.val_min_len")).addText(
          (x) => x.setValue(s.minLen != null ? String(s.minLen) : "").onChange((v) => s.minLen = /^\d+$/.test(v) ? +v : void 0)
        );
        new import_obsidian.Setting(body).setName(t("e.val_max_len")).addText(
          (x) => x.setValue(s.maxLen != null ? String(s.maxLen) : "").onChange((v) => s.maxLen = /^\d+$/.test(v) ? +v : void 0)
        );
      }
      if (s.type === "list") body.createEl("p", { cls: "setting-item-description", text: t("e.val_list_help") });
      new import_obsidian.Setting(body).setName(t("e.val_required")).addToggle((x) => x.setValue(!!s.required).onChange((v) => s.required = v || void 0));
      new import_obsidian.Setting(body).setName(t("e.val_formula")).setDesc(t("e.val_formula_help")).addText((x) => x.setPlaceholder("=AND(B2>0,B2<=100)").setValue(s.formula ?? "").onChange((v) => s.formula = v.trim() || void 0));
      new import_obsidian.Setting(body).setName(t("e.val_message")).addText((x) => x.setValue(s.message ?? "").onChange((v) => s.message = v.trim() || void 0));
    };
    draw();
    new import_obsidian.Setting(this.contentEl).addButton(
      (b) => b.setButtonText(t("e.remove_rule")).onClick(async () => {
        this.close();
        await this.onDone(null);
      })
    ).addButton(
      (b) => b.setButtonText(t("m.save")).setCta().onClick(async () => {
        if (this.spec.formula && !this.spec.formula.startsWith("=")) {
          new import_obsidian.Notice(t("e.formula_needs_eq"));
          return;
        }
        this.close();
        await this.onDone(this.spec);
      })
    );
  }
};
var ViolationsModal = class extends import_obsidian.Modal {
  constructor(app, list2, jump) {
    super(app);
    this.list = list2;
    this.jump = jump;
  }
  onOpen() {
    this.titleEl.setText(t("e.violations_title", this.list.length));
    if (!this.list.length) {
      this.contentEl.createEl("p", { text: t("e.violations_none") });
      return;
    }
    const ul = this.contentEl.createEl("ul", { cls: "pte-violations" });
    for (const v of this.list.slice(0, 500)) {
      const li = ul.createEl("li");
      const a = li.createEl("a", { text: `${String.fromCharCode(65 + v.col % 26)}${v.col >= 26 ? "+" : ""} \xB7 ${t("e.line_n", v.line + 1)}`, href: "#" });
      a.addEventListener("click", (e) => {
        e.preventDefault();
        this.close();
        this.jump(v.line);
      });
      li.appendText(" \u2014 " + v.message);
    }
  }
};
var SCOPES = ["cell", "row", "column", "table"];
var CellStyleModal = class extends import_obsidian.Modal {
  constructor(app, css, applyScope, onDone) {
    super(app);
    this.css = css;
    this.applyScope = applyScope;
    this.onDone = onDone;
    this.props = {};
  }
  onOpen() {
    this.titleEl.setText(t("e.cell_style_title"));
    const cur = (p) => cssProp(this.css, p) ?? "";
    const set = (p, v) => this.props[p] = v || null;
    const c = this.contentEl;
    new import_obsidian.Setting(c).setName(t("e.scope")).addDropdown((d) => {
      for (const s of SCOPES) d.addOption(s, t(`m.scope_${s}`));
      d.setValue(this.applyScope).onChange((v) => this.applyScope = v);
    });
    new import_obsidian.Setting(c).setName(t("e.decoration")).addDropdown((d) => {
      d.addOption("", t("e.unchanged")).addOption("none", t("e.none")).addOption("underline", t("e.underline")).addOption("line-through", t("e.strike")).addOption("underline line-through", t("e.underline_strike")).setValue(cur("text-decoration")).onChange((v) => set("text-decoration", v));
    });
    new import_obsidian.Setting(c).setName(t("e.font_weight")).addDropdown((d) => {
      d.addOption("", t("e.unchanged")).addOption("bold", t("e.bold")).addOption("normal", t("e.normal")).setValue(cur("font-weight")).onChange((v) => set("font-weight", v));
    });
    new import_obsidian.Setting(c).setName(t("e.font_style")).addDropdown((d) => {
      d.addOption("", t("e.unchanged")).addOption("italic", t("e.italic")).addOption("normal", t("e.normal")).setValue(cur("font-style")).onChange((v) => set("font-style", v));
    });
    new import_obsidian.Setting(c).setName(t("e.font_size")).addDropdown((d) => {
      d.addOption("", t("e.default"));
      for (const s of ["75%", "85%", "100%", "115%", "130%", "150%", "200%"]) d.addOption(s, s);
      d.setValue(cur("font-size")).onChange((v) => set("font-size", v));
    });
    new import_obsidian.Setting(c).setName(t("e.h_align")).addDropdown((d) => {
      d.addOption("", t("e.default")).addOption("left", t("e.left")).addOption("center", t("e.center")).addOption("right", t("e.right")).addOption("justify", t("e.justify"));
      d.setValue(cur("text-align")).onChange((v) => set("text-align", v));
    });
    new import_obsidian.Setting(c).setName(t("e.v_align")).addDropdown((d) => {
      d.addOption("", t("e.default")).addOption("top", t("e.top")).addOption("middle", t("e.middle")).addOption("bottom", t("e.bottom"));
      d.setValue(cur("vertical-align")).onChange((v) => set("vertical-align", v));
    });
    new import_obsidian.Setting(c).setName(t("e.padding")).addDropdown((d) => {
      d.addOption("", t("e.default"));
      for (const s of ["0px", "2px 4px", "4px 8px", "8px 12px", "12px 16px"]) d.addOption(s, s);
      d.setValue(cur("padding")).onChange((v) => set("padding", v));
    });
    new import_obsidian.Setting(c).setName(t("e.wrap")).addDropdown((d) => {
      d.addOption("", t("e.default")).addOption("normal", t("e.wrap_on")).addOption("nowrap", t("e.wrap_off")).addOption("pre-wrap", t("e.wrap_pre"));
      d.setValue(cur("white-space")).onChange((v) => set("white-space", v));
    });
    new import_obsidian.Setting(c).addButton(
      (b) => b.setButtonText(t("e.reset_styles")).onClick(async () => {
        this.close();
        const all = {};
        for (const p of ["text-decoration", "font-weight", "font-style", "font-size", "text-align", "vertical-align", "padding", "white-space"]) all[p] = null;
        await this.onDone(all, this.applyScope);
      })
    ).addButton(
      (b) => b.setButtonText(t("e.apply")).setCta().onClick(async () => {
        this.close();
        await this.onDone(this.props, this.applyScope);
      })
    );
  }
};
var ChartModal = class extends import_obsidian.Modal {
  constructor(fx, spec, sourcePath, onDone) {
    super(fx.app);
    this.fx = fx;
    this.spec = spec;
    this.sourcePath = sourcePath;
    this.onDone = onDone;
    this.redraw = (0, import_obsidian.debounce)(() => void this.fx.drawChart(this.preview, this.spec, this.sourcePath, null), 250, true);
  }
  onOpen() {
    this.modalEl.addClass("pte-chart-modal");
    this.titleEl.setText(t("c.dialog_title"));
    const wrap = this.contentEl.createDiv({ cls: "pte-chart-modal-grid" });
    const form = wrap.createDiv({ cls: "pte-chart-form" });
    this.preview = wrap.createDiv({ cls: "pte-chart-preview pte-chart" });
    const s = this.spec;
    const list2 = (v) => v.split(",").map((x) => x.trim()).filter(Boolean);
    const text = (name, value, ph, on, desc) => {
      const st = new import_obsidian.Setting(form).setName(name).addText(
        (x) => x.setPlaceholder(ph).setValue(value).onChange((v) => {
          on(v);
          this.redraw();
        })
      );
      if (desc) st.setDesc(desc);
    };
    const num2 = (v) => v.trim() === "" || !isFinite(+v) ? null : +v;
    new import_obsidian.Setting(form).setName(t("c.type")).addDropdown((d) => {
      for (const ty of CHART_TYPES) d.addOption(ty, t(`c.type_${ty}`));
      d.setValue(s.type).onChange((v) => {
        s.type = v;
        this.redraw();
      });
    });
    text(t("c.table"), s.table, "sales / [Note]sales", (v) => s.table = v.trim(), t("c.table_help"));
    text(t("c.x"), s.x, "A", (v) => s.x = v.trim(), t("c.col_help"));
    text(t("c.y"), s.y.join(", "), "B, C", (v) => s.y = list2(v));
    text(t("c.y2"), s.y2.join(", "), "D", (v) => s.y2 = list2(v));
    text(t("c.lines"), s.lines.join(", "), "C", (v) => s.lines = list2(v), t("c.lines_help"));
    text(t("c.title"), s.title, "", (v) => s.title = v);
    text(t("c.x_title"), s.xTitle, "", (v) => s.xTitle = v);
    text(t("c.y_title"), s.yTitle, "", (v) => s.yTitle = v);
    text(t("c.y2_title"), s.y2Title, "", (v) => s.y2Title = v);
    text(t("c.y_unit"), s.yUnit, "mm", (v) => s.yUnit = v.trim());
    text(t("c.y_min"), s.yMin == null ? "" : String(s.yMin), t("c.auto"), (v) => s.yMin = num2(v));
    text(t("c.y_max"), s.yMax == null ? "" : String(s.yMax), t("c.auto"), (v) => s.yMax = num2(v));
    text(t("c.x_min"), s.xMin == null ? "" : String(s.xMin), t("c.auto"), (v) => s.xMin = num2(v));
    text(t("c.x_max"), s.xMax == null ? "" : String(s.xMax), t("c.auto"), (v) => s.xMax = num2(v));
    new import_obsidian.Setting(form).setName(t("c.log_y")).addToggle(
      (x) => x.setValue(s.logY).onChange((v) => {
        s.logY = v;
        this.redraw();
      })
    );
    new import_obsidian.Setting(form).setName(t("c.log_x")).addToggle(
      (x) => x.setValue(s.logX).onChange((v) => {
        s.logX = v;
        this.redraw();
      })
    );
    new import_obsidian.Setting(form).setName(t("c.legend")).addDropdown((d) => {
      for (const v of ["top", "bottom", "right", "none"]) d.addOption(v, t(`c.legend_${v}`));
      d.setValue(s.legend).onChange((v) => {
        s.legend = v;
        this.redraw();
      });
    });
    new import_obsidian.Setting(form).setName(t("c.line_style")).addDropdown((d) => {
      for (const v of ["solid", "dashed", "dotted"]) d.addOption(v, t(`c.line_${v}`));
      d.setValue(s.lineStyle).onChange((v) => {
        s.lineStyle = v;
        this.redraw();
      });
    });
    new import_obsidian.Setting(form).setName(t("c.markers")).addToggle(
      (x) => x.setValue(s.markers).onChange((v) => {
        s.markers = v;
        this.redraw();
      })
    );
    new import_obsidian.Setting(form).setName(t("c.trend")).addDropdown((d) => {
      for (const v of ["none", "linear", "poly2", "exp", "log", "movavg"]) d.addOption(v, t(`c.trend_${v}`));
      d.setValue(s.trend).onChange((v) => {
        s.trend = v;
        this.redraw();
      });
    });
    text(t("c.ref_lines"), formatRefLines(s.refLines), t("c.ref_placeholder"), (v) => s.refLines = parseRefLines(v), t("c.ref_help"));
    text(t("c.colors"), s.colors.join(", "), "#4e79a7, #f28e2b", (v) => s.colors = list2(v));
    text(t("c.bins"), s.bins ? String(s.bins) : "", t("c.auto"), (v) => s.bins = /^\d+$/.test(v) ? +v : 0);
    text(t("c.skip_last"), s.skipLast ? String(s.skipLast) : "", "0", (v) => s.skipLast = /^\d+$/.test(v) ? +v : 0, t("c.skip_last_help"));
    text(t("c.width"), String(s.width), "640", (v) => s.width = Math.max(200, Math.min(2e3, +v || 640)));
    text(t("c.height"), String(s.height), "360", (v) => s.height = Math.max(150, Math.min(1500, +v || 360)));
    new import_obsidian.Setting(this.contentEl).addButton((b) => b.setButtonText(t("m.cancel")).onClick(() => this.close())).addButton(
      (b) => b.setButtonText(t("m.save")).setCta().onClick(async () => {
        this.close();
        await this.onDone(this.spec);
      })
    );
    this.redraw();
  }
};
function buildApi(fx, version) {
  const read = async (path) => {
    const f = fx.app.vault.getAbstractFileByPath(path);
    return f instanceof import_obsidian.TFile ? (await fx.app.vault.cachedRead(f)).split("\n") : null;
  };
  return {
    version,
    async readTable(notePath, id) {
      const lines = await read(notePath);
      if (!lines) return null;
      const tbl = listTables(lines).find((x) => x.id === id);
      return tbl ? tableGrid(lines, tbl.start)?.rows ?? null : null;
    },
    async listTables(notePath) {
      const lines = await read(notePath);
      return lines ? listTables(lines).map((x) => x.id).filter((x) => !!x) : [];
    },
    async renderChart(el2, chartSource, sourcePath) {
      await fx.drawChart(el2, parseChartSpec(chartSource), sourcePath, null);
    }
  };
}

// src/main.ts
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var pluginNoticesEnabled = () => true;
var Notice2 = class extends import_obsidian2.Notice {
  constructor(message, duration) {
    super(message, duration);
    if (!pluginNoticesEnabled()) this.hide();
  }
};
var ALIGNMENTS = [
  ["left", t("m.align_left"), "align-left"],
  ["center", t("m.align_center"), "align-center"],
  ["right", t("m.align_right"), "align-right"]
];
var PASTE_SPECIAL = [
  [t("m.all"), "clipboard-paste", "all", false],
  [t("m.values"), "hash", "values", false],
  [t("m.formulas"), "function-square", "formulas", false],
  [t("m.formats"), "paintbrush", "formats", false],
  [t("m.transpose"), "flip-horizontal-2", "all", true]
];
var BLOCK_CONTAINERS = /* @__PURE__ */ new Set([
  "div",
  "section",
  "article",
  "main",
  "body",
  "html",
  "table",
  "tbody",
  "thead",
  "tfoot",
  "tr",
  "td",
  "th",
  "figure",
  "figcaption",
  "header",
  "footer",
  "nav",
  "aside",
  "dl",
  "dd",
  "dt",
  "span",
  "font",
  "label"
]);
function htmlToCellMarkdown(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const lines = [];
  const pad = (d) => "\xA0\xA0".repeat(d);
  const bold = (el2) => {
    const w = el2.style.fontWeight;
    if (w === "normal" || w === "400") return false;
    return /^(b|strong)$/i.test(el2.tagName) || w === "bold" || w === "bolder" || /^\d+$/.test(w) && +w >= 600;
  };
  const italic = (el2) => {
    if (el2.style.fontStyle === "normal") return false;
    return /^(i|em)$/i.test(el2.tagName) || el2.style.fontStyle === "italic";
  };
  const inlineNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/\s+/g, " ");
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el2 = node;
    const tag = el2.tagName.toLowerCase();
    if (tag === "br") return "\n";
    if (tag === "script" || tag === "style") return "";
    if (tag === "code" || tag === "tt") {
      const t2 = (el2.textContent ?? "").replace(/\s+/g, " ").trim();
      return t2 ? "`" + t2 + "`" : "";
    }
    if (tag === "a") {
      const t2 = inline(el2).trim();
      const href = el2.getAttribute("href") ?? "";
      return href && t2 ? `[${t2}](${href})` : t2;
    }
    let inner = inline(el2);
    const trimmed = inner.trim();
    if (trimmed && (bold(el2) || italic(el2))) {
      const lead = inner.slice(0, inner.length - inner.trimStart().length);
      const tail = inner.slice(inner.trimEnd().length);
      const mark = bold(el2) ? "**" : "*";
      inner = lead + mark + trimmed + mark + tail;
    }
    return inner;
  };
  const inline = (parent) => Array.from(parent.childNodes).map(inlineNode).join("");
  const pushInline = (indent, text) => {
    const t2 = text.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
    if (t2) for (const ln2 of t2.split("\n")) lines.push(pad(indent) + ln2);
  };
  const walkList = (listEl, indent, ordered) => {
    let n = 1;
    for (const li of Array.from(listEl.children)) {
      if (li.tagName.toLowerCase() !== "li") continue;
      const marker = ordered ? `${n++}. ` : "\u2022 ";
      let head = "";
      const nested = [];
      li.childNodes.forEach((k) => {
        if (k.nodeType === Node.ELEMENT_NODE && /^[uo]l$/i.test(k.tagName)) nested.push(k);
        else head += inlineNode(k);
      });
      lines.push(pad(indent) + marker + head.replace(/\s+/g, " ").trim());
      for (const sub of nested) walkList(sub, indent + 1, sub.tagName.toLowerCase() === "ol");
    }
  };
  const walk = (parent, indent) => {
    parent.childNodes.forEach((c) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const t2 = (c.textContent ?? "").replace(/\s+/g, " ").trim();
        if (t2) lines.push(pad(indent) + t2);
        return;
      }
      if (c.nodeType !== Node.ELEMENT_NODE) return;
      const el2 = c;
      const tag = el2.tagName.toLowerCase();
      if (tag === "ul" || tag === "ol") {
        walkList(el2, indent, tag === "ol");
        lines.push("");
      } else if (/^h[1-6]$/.test(tag)) {
        const t2 = inline(el2).trim();
        if (t2) {
          lines.push(pad(indent) + "**" + t2 + "**");
          lines.push("");
        }
      } else if (tag === "p") {
        pushInline(indent, inline(el2));
        lines.push("");
      } else if (tag === "blockquote") {
        pushInline(indent, "> " + inline(el2));
      } else if (tag === "br") {
        lines.push("");
      } else if (tag === "script" || tag === "style" || tag === "head" || tag === "noscript") {
      } else if (BLOCK_CONTAINERS.has(tag)) {
        walk(el2, indent);
      } else {
        pushInline(indent, inline(el2));
      }
    });
  };
  walk(doc.body, 0);
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").replace(/^\n+|\n+$/g, "");
}
var VIEW_TYPE_PT = "power-tables-view";
var EDGE_GRAB = 6;
function colLetter(n) {
  let s = "";
  do {
    s = String.fromCharCode(65 + n % 26) + s;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return s;
}
function cellText2(cell) {
  return (cell?.textContent ?? "").trim();
}
function filterLabel(f) {
  const names = {
    in: t("m.flt_showing"),
    ex: t("m.flt_hiding"),
    gt: t("m.greater_than"),
    lt: t("m.less_than"),
    eq: t("m.flt_equals"),
    contains: t("m.flt_contains"),
    starts: t("m.begins_with"),
    ends: t("m.ends_with"),
    between: t("m.flt_between"),
    empty: t("m.is_empty"),
    notempty: t("m.is_not_empty")
  };
  if (f.op === "empty" || f.op === "notempty") return names[f.op];
  const vals = f.value.split("~").filter(Boolean);
  if (f.op === "in" || f.op === "ex") {
    const head = vals.slice(0, 3).join(", ");
    return `${names[f.op]} ${head}${vals.length > 3 ? t("m.and_0_more", vals.length - 3) : ""}`;
  }
  return t("e.flt_phrase", names[f.op], f.value);
}
var DEFAULT_SETTINGS = {
  // Design-handoff palette: a row of soft fills, a row of medium fills,
  // and a row of strong text colors (8 each).
  palette: "#FFFFFF, #EFEAFC, #E3F0FC, #E2F5EA, #FDF3D7, #FCE9DC, #FDE8E6, #F1F1F4, #D9CCF7, #BFDDF8, #BEE9CF, #F8E4A0, #F7CDB0, #F6C3BE, #DFDFE5, #B9B9C2, #6D28D9, #0B6BCB, #1E8553, #B45309, #C2410C, #B42318, #374151, #1A1A1F",
  paletteDark: "",
  lastFill: "#EFEAFC",
  lastText: "#B42318",
  lastHl: "#BEE9CF",
  lastMode: "fill",
  hideMarkup: true,
  panelMode: "sidebar",
  autoOpenSidebar: true,
  stripedRows: false,
  compactTables: false,
  fillHeaders: true,
  headerFill: "#E3F0FC",
  headerFillDark: "",
  stickyHeaders: true,
  filterRow: false,
  toolbarX: null,
  toolbarY: null,
  fmtModalX: null,
  fmtModalY: null,
  openOnStart: false,
  cellRefs: true,
  fillHandle: true,
  tableBar: true,
  penStyle: "thin",
  penColor: "default",
  showNotifications: true,
  units: DEFAULT_ENHANCED.units,
  validationWarn: DEFAULT_ENHANCED.validationWarn
};
var hiderInstalled = import_state.Facet.define({ combine: (v) => v.length > 0 });
var ptbPoke = import_state.StateEffect.define();
function buildTagHider(plugin) {
  return import_view.ViewPlugin.fromClass(
    class {
      constructor(view) {
        ({ deco: this.deco, hidden: this.hidden } = this.safeBuild(view));
        this.clampCursor(view);
      }
      update(u) {
        if (u.docChanged || u.viewportChanged || u.selectionSet || u.focusChanged || u.geometryChanged || u.transactions.some((t2) => t2.effects.some((e) => e.is(ptbPoke)))) {
          ({ deco: this.deco, hidden: this.hidden } = this.safeBuild(u.view));
          this.clampCursor(u.view);
        }
      }
      /**
       * Obsidian mounts cell editors with the cursor at the end of the raw
       * text (i.e. after the hidden </span>) so typed text would land
       * outside the wrapper. When a cell's doc is exactly one wrapped
       * value, keep an empty cursor inside the content.
       */
      clampCursor(view) {
        if (!view.dom.closest("td, th")) return;
        window.requestAnimationFrame(() => {
          if (!view.dom.isConnected) return;
          const doc = view.state.doc.toString();
          const m = doc.match(/^(<span class="ptb[^"]*"(?:\s+(?:data-sum|data-calc|data-f|data-b|data-fmt|style)="[^"]*")*\s*>)[\s\S]*<\/span>$/);
          let start = m ? m[1].length : 0;
          let end = m ? doc.length - "</span>".length : doc.length;
          const w = emphasisWrap(doc.slice(start, end));
          start += w.lead;
          end -= w.trail;
          if (start <= 0 && end >= doc.length) return;
          const s = view.state.selection.main;
          if (!s.empty || s.head >= start && s.head <= end) return;
          view.dispatch({ selection: { anchor: Math.min(Math.max(s.head, start), end) } });
        });
      }
      // CodeMirror silently disables a view plugin whose update throws
      // ("CodeMirror plugin crashed", easy to miss). Fail soft and loud.
      safeBuild(view) {
        try {
          return this.build(view);
        } catch (e) {
          console.error("Power Tables: tag hider failed", e);
          return { deco: import_view.Decoration.none, hidden: import_view.Decoration.none };
        }
      }
      build(view) {
        const decoB = new import_state.RangeSetBuilder();
        const hideB = new import_state.RangeSetBuilder();
        const lp = view.state.field(import_obsidian2.editorLivePreviewField, false);
        const inTableCell = view.dom.closest(".cm-table-widget, td, th") != null;
        if (!plugin.settings.hideMarkup || lp === false && !inTableCell) {
          return { deco: decoB.finish(), hidden: hideB.finish() };
        }
        const sel = view.state.selection.ranges;
        const touched = (a, b) => sel.some((r) => r.to > a && r.from < b);
        const ranges = view.state.doc.length <= 1e5 ? [{ from: 0, to: view.state.doc.length }] : view.visibleRanges;
        const cellDoc = view.dom.closest("td, th") != null;
        const docLen = view.state.doc.length;
        if (cellDoc && docLen <= 1e4) {
          const whole = view.state.doc.toString();
          if (!whole.includes('<span class="ptb')) {
            const w = emphasisWrap(whole);
            if (w.lead && !touched(0, w.lead) && !touched(docLen - w.trail, docLen)) {
              decoB.add(0, w.lead, import_view.Decoration.replace({}));
              hideB.add(0, w.lead, import_view.Decoration.replace({}));
              decoB.add(docLen - w.trail, docLen, import_view.Decoration.replace({}));
              hideB.add(docLen - w.trail, docLen, import_view.Decoration.replace({}));
            }
          }
        }
        for (const { from, to } of ranges) {
          const text = view.state.doc.sliceString(from, to);
          const openRe = /<span class="ptb[^"]*"(?:\s+(?:data-sum|data-calc|data-f|data-b|data-fmt|style)="[^"]*")*\s*>/g;
          let m;
          while (m = openRe.exec(text)) {
            const openFrom = from + m.index;
            const openTo = openFrom + m[0].length;
            let depth = 1;
            let i = openTo - from;
            let closeFrom = -1;
            while (i < text.length) {
              const nextOpen = text.indexOf("<span", i);
              const nextClose = text.indexOf("</span>", i);
              if (nextClose === -1) break;
              if (nextOpen !== -1 && nextOpen < nextClose) {
                depth++;
                i = nextOpen + 5;
                continue;
              }
              depth--;
              if (depth === 0) {
                closeFrom = from + nextClose;
                break;
              }
              i = nextClose + 7;
            }
            if (closeFrom < 0) continue;
            const closeTo = closeFrom + 7;
            openRe.lastIndex = closeTo - from;
            if (touched(openFrom, openTo) || touched(closeFrom, closeTo)) continue;
            const style = m[0].match(/style="([^"]*)"/)?.[1] ?? "";
            decoB.add(openFrom, openTo, import_view.Decoration.replace({}));
            hideB.add(openFrom, openTo, import_view.Decoration.replace({}));
            let w = cellDoc ? emphasisWrap(text.slice(openTo - from, closeFrom - from)) : { lead: 0, trail: 0 };
            if (w.lead && (touched(openTo, openTo + w.lead) || touched(closeFrom - w.trail, closeFrom))) {
              w = { lead: 0, trail: 0 };
            }
            if (w.lead) {
              decoB.add(openTo, openTo + w.lead, import_view.Decoration.replace({}));
              hideB.add(openTo, openTo + w.lead, import_view.Decoration.replace({}));
            }
            if (closeFrom - w.trail > openTo + w.lead && style) {
              decoB.add(
                openTo + w.lead,
                closeFrom - w.trail,
                import_view.Decoration.mark({ class: "ptb-live", attributes: { style } })
              );
            }
            if (w.trail) {
              decoB.add(closeFrom - w.trail, closeFrom, import_view.Decoration.replace({}));
              hideB.add(closeFrom - w.trail, closeFrom, import_view.Decoration.replace({}));
            }
            decoB.add(closeFrom, closeTo, import_view.Decoration.replace({}));
            hideB.add(closeFrom, closeTo, import_view.Decoration.replace({}));
          }
        }
        return { deco: decoB.finish(), hidden: hideB.finish() };
      }
    },
    {
      decorations: (v) => v.deco,
      provide: (p) => import_view.EditorView.atomicRanges.of((view) => view.plugin(p)?.hidden ?? import_view.Decoration.none)
    }
  );
}
var PowerTablesPlugin = class extends import_obsidian2.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
    /** The settings as they last stood on disk, read or written by us. Whatever
     *  differs from this in memory is OUR change, and only those keys may
     *  overwrite a synced data.json; see saveSettings(). */
    this.baseline = { ...DEFAULT_SETTINGS };
    /** Panel "Apply to" scope for colors, text styles, number formats, and Clear values. */
    this.uiScope = "cell";
    this.toolbar = null;
    this.clickTarget = null;
    /** Cell under the most recent right-button press, cleared by any press that
     *  missed a table. Obsidian owns the context menu on a link, so this is how
     *  the handler filling that menu knows the link was in one of our cells. */
    this.rightPressCell = null;
    /** Set only for the length of a menu action, by withCell. */
    this.pinnedTarget = null;
    this.outlined = null;
    this.scanQueued = false;
    this.recalcTimers = /* @__PURE__ */ new Map();
    this.startupRerenderTimer = null;
    this.panels = /* @__PURE__ */ new Set();
    this.tableBars = /* @__PURE__ */ new Map();
    /** The look the format painter is holding, or null when it is off. */
    this.painter = null;
    /** "once" pays out on the next cell and disarms; "locked" keeps painting
     *  until it is switched off. The brush cycles off -> once -> locked -> off,
     *  so the sticky mode is found by clicking the button rather than by
     *  knowing Excel's undocumented double-click. */
    this.painterMode = "off";
    /** The cell a payout would be a no-op on: the source to begin with, then
     *  whichever cell was painted last. Without it a locked painter repaints
     *  the cell it is already sitting on. */
    this.painterFrom = null;
    /** applyFromUI calls updatePanels, which calls paintIfArmed, so a locked
     *  painter would re-enter itself forever. A one-shot painter never noticed
     *  because it disarmed before applying. */
    this.painting = false;
    /** The armed border-drawing tool, or null. */
    this.pen = null;
    this.stickySel = null;
    /** Where the guide gesture started, so a drag or a Shift-click extends from
     *  the first guide pressed rather than from the one under the pointer. */
    this.guideAnchor = null;
    this.autoRevealed = false;
    this.resizing = null;
    this.edgeHover = null;
    this.statsEl = null;
    /** Selection snapshot backing the stats chip; the Insert press consumes it. */
    this.statsSel = null;
    /** The last block copied or cut from a table, and the plain text that went to
     *  the system clipboard alongside it. The text is how a paste tells our own
     *  copy from anything the user has copied since: matching text means the rich
     *  block is still what the clipboard is describing, and anything else is
     *  somebody else's data that has to land as values. */
    this.clip = null;
    this.clipText = "";
    /** The open AutoFilter dropdown, if any. Only ever one. */
    this.filterMenu = null;
    /** Where a keyboard range selection started. Obsidian's selectedCells is a
     *  set and cannot say which corner was the anchor, so the corner the arrows
     *  are pivoting around is remembered here. */
    this.keyAnchor = null;
    this.fmtModal = null;
    this.hiderView = buildTagHider(this);
    this.hiderExtension = [hiderInstalled.of(true), this.hiderView];
    /** Set by the Recalculate command: the next settle pass updates TODAY()/NOW(). */
    this.clockRefreshOnce = false;
  }
  get plugin() {
    return this;
  }
  async onload() {
    await this.loadSettings();
    pluginNoticesEnabled = () => this.settings.showNotifications;
    this.enhanced = new EnhancedFeatures(this);
    this.enhanced.install();
    this.api = buildApi(this.enhanced, this.manifest.version);
    this.registerView(VIEW_TYPE_PT, (leaf) => new PowerTablesView(leaf, this));
    this.addRibbonIcon("table", t("m.power_tables"), () => void this.openPanel());
    this.addCommand({ id: "open-sidebar", icon: "panel-right", name: t("m.open_panel"), callback: () => void this.openPanel() });
    this.addCommand({ id: "toggle-toolbar", icon: "panel-top", name: t("m.toggle_floating_panel"), callback: () => this.toggleToolbar() });
    this.addCommand({
      id: "clear-cell",
      icon: "eraser",
      name: t("m.clear_colors_in_current_cell"),
      callback: () => void this.applyColor({ bg: null, fg: null }, "cell")
    });
    this.addCommand({
      id: "clear-table",
      icon: "eraser",
      name: t("m.clear_all_colors_in_current_table"),
      callback: () => void this.applyColor({ bg: null, fg: null }, "table")
    });
    this.addCommand({
      id: "fill-last",
      icon: "paint-bucket",
      name: t("m.fill_with_last_color"),
      callback: () => this.applyLastColor("fill")
    });
    this.addCommand({
      id: "fill-down",
      icon: "arrow-down-to-line",
      name: t("m.fill_down"),
      callback: () => void this.fill("down")
    });
    this.addCommand({
      id: "fill-right",
      icon: "arrow-right-to-line",
      name: t("m.fill_right"),
      callback: () => void this.fill("right")
    });
    this.addCommand({
      id: "filter-column",
      icon: "list-filter",
      name: t("m.filter_this_column"),
      callback: () => this.openFilterForTarget()
    });
    this.addCommand({
      id: "clear-filters",
      icon: "filter-x",
      name: t("m.clear_all_filters_in_this_table"),
      callback: () => void this.clearFilters()
    });
    this.addCommand({
      id: "data-validation",
      icon: "list-checks",
      name: t("m.data_validation_column_list"),
      callback: () => this.openListModal()
    });
    this.addCommand({ id: "copy-cells", icon: "copy", name: t("m.copy_cells"), callback: () => void this.copyCells() });
    this.addCommand({ id: "cut-cells", icon: "scissors", name: t("m.cut_cells"), callback: () => void this.copyCells(true) });
    this.addCommand({
      id: "paste-cells",
      icon: "clipboard-paste",
      name: t("m.paste_cells"),
      callback: () => void this.pasteCells()
    });
    this.addCommand({
      id: "paste-values",
      icon: "hash",
      name: t("m.paste_special_values"),
      callback: () => void this.pasteCells("values")
    });
    this.addCommand({
      id: "paste-formulas",
      icon: "function-square",
      name: t("m.paste_special_formulas"),
      callback: () => void this.pasteCells("formulas")
    });
    this.addCommand({
      id: "paste-formats",
      icon: "paintbrush",
      name: t("m.paste_special_formats"),
      callback: () => void this.pasteCells("formats")
    });
    this.addCommand({
      id: "paste-transpose",
      icon: "flip-horizontal-2",
      name: t("m.paste_special_transpose"),
      callback: () => void this.pasteCells("all", true)
    });
    this.addCommand({
      id: "paste-into-cell",
      icon: "clipboard-type",
      name: t("m.paste_into_a_single_cell"),
      callback: () => void this.pasteIntoCell()
    });
    this.addCommand({
      id: "text-last",
      icon: "type",
      name: t("m.color_text_with_last_color"),
      callback: () => this.applyLastColor("text")
    });
    this.addCommand({
      id: "hl-last",
      icon: "highlighter",
      name: t("m.highlight_with_last_color"),
      callback: () => this.applyLastColor("hl")
    });
    this.addCommand({
      id: "sum-column",
      icon: "sigma",
      name: t("m.toggle_live_column_sum_in_current"),
      callback: () => void this.sumInto("column")
    });
    this.addCommand({
      id: "sum-row",
      icon: "sigma",
      name: t("m.toggle_live_row_sum_in_current"),
      callback: () => void this.sumInto("row")
    });
    this.addCommand({
      id: "sort-asc",
      icon: "arrow-up-narrow-wide",
      name: t("m.sort_table_by_current_column_ascending"),
      callback: () => void this.sortTable("asc")
    });
    this.addCommand({
      id: "sort-desc",
      icon: "arrow-down-wide-narrow",
      name: t("m.sort_table_by_current_column_descending"),
      callback: () => void this.sortTable("desc")
    });
    this.addCommand({ id: "move-row-up", icon: "arrow-up", name: t("m.move_row_up"), callback: () => void this.moveRow(-1) });
    this.addCommand({ id: "move-row-down", icon: "arrow-down", name: t("m.move_row_down"), callback: () => void this.moveRow(1) });
    this.addCommand({ id: "move-col-left", icon: "arrow-left", name: t("m.move_column_left"), callback: () => void this.moveColumn(-1) });
    this.addCommand({ id: "move-col-right", icon: "arrow-right", name: t("m.move_column_right"), callback: () => void this.moveColumn(1) });
    this.addCommand({ id: "insert-row-above", icon: "plus", name: t("m.insert_row_above"), callback: () => void this.insertRow("above") });
    this.addCommand({ id: "insert-row-below", icon: "plus", name: t("m.insert_row_below"), callback: () => void this.insertRow("below") });
    this.addCommand({ id: "insert-col-left", icon: "plus", name: t("m.insert_column_left"), callback: () => void this.insertColumn("left") });
    this.addCommand({ id: "insert-col-right", icon: "plus", name: t("m.insert_column_right"), callback: () => void this.insertColumn("right") });
    this.addCommand({ id: "duplicate-row", icon: "copy", name: t("m.duplicate_row"), callback: () => void this.duplicateRow() });
    this.addCommand({ id: "delete-row", icon: "trash-2", name: t("m.delete_row"), callback: () => void this.deleteRow() });
    this.addCommand({ id: "delete-col", icon: "trash-2", name: t("m.delete_column"), callback: () => void this.deleteColumn() });
    this.addCommand({ id: "clear-contents", icon: "eraser", name: t("m.clear_cell_contents"), callback: () => void this.clearContents(null) });
    this.addCommand({ id: "import-csv", icon: "upload", name: t("m.import_csv_excel_data"), callback: () => this.openImportModal() });
    this.addCommand({
      id: "paste-data",
      icon: "clipboard-paste",
      name: t("m.paste_data_from_the_clipboard_append"),
      callback: () => void this.pasteFromClipboard()
    });
    this.addCommand({ id: "totals-row", icon: "sigma", name: t("m.insert_totals_row"), callback: () => void this.insertTotalsRow() });
    this.addCommand({ id: "prettify", icon: "align-justify", name: t("m.prettify_table_align_pipes"), callback: () => void this.prettifyTable() });
    this.addCommand({
      id: "autofit-widths",
      icon: "move-horizontal",
      name: t("m.auto_fit_column_widths"),
      callback: () => void this.autoFitColumnWidths()
    });
    this.addCommand({
      id: "insert-demo",
      icon: "table",
      name: t("m.insert_demo_table"),
      callback: () => {
        const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
        if (!view || view.getMode() === "preview") {
          new Notice2(t("m.power_tables_open_a_note_in"));
          return;
        }
        const cur = view.editor.getCursor("head");
        const demo = t("e.demo_table");
        view.editor.replaceRange(demo + "\n", { line: cur.line, ch: 0 });
        new Notice2(t("m.demo_table_inserted_the_fee_row"));
      }
    });
    this.addCommand({ id: "copy-csv", icon: "copy", name: t("m.copy_table_as_csv"), callback: () => void this.copyTableCsv() });
    this.addCommand({ id: "edit-formula", icon: "calculator", name: t("m.edit_cell_value_formula"), callback: () => this.openFormulaModal() });
    this.addCommand({ id: "dedupe", icon: "copy-minus", name: t("m.remove_duplicate_rows"), callback: () => this.openDedupeModal() });
    this.addCommand({ id: "transpose", icon: "flip-horizontal-2", name: t("m.transpose_table"), callback: () => void this.transposeTable() });
    this.addCommand({ id: "text-to-columns", icon: "split-square-horizontal", name: t("m.text_to_columns"), callback: () => this.openSplitModal() });
    this.addCommand({ id: "find-replace", icon: "replace", name: t("m.find_and_replace_in_table"), callback: () => this.openReplaceModal() });
    this.addCommand({ id: "summarize", icon: "table-2", name: t("m.summarize_table"), callback: () => this.openSummarizeModal() });
    this.addCommand({ id: "rule-modal", icon: "palette", name: t("m.conditional_color_rule"), callback: () => this.openRulesModal() });
    this.addCommand({ id: "format-cells", icon: "paintbrush", name: t("m.format_cells"), callback: () => this.openFormatModal() });
    this.addCommand({
      id: "debug-report",
      icon: "bug",
      name: t("m.copy_debug_report_troubleshooting"),
      callback: () => {
        new Notice2(t("m.power_tables_watching_editors_for_12"));
        const rows = [];
        const seen = /* @__PURE__ */ new Set();
        const snap = (ev, el2, when) => {
          const inst = ev.plugin(this.hiderView);
          const doc = ev.state.doc.toString();
          rows.push({
            when,
            inTd: el2.closest("td, th") != null,
            lp: ev.state.field(import_obsidian2.editorLivePreviewField, false) ?? "missing",
            extensionInstalled: ev.state.facet(hiderInstalled),
            pluginActive: inst != null,
            decorations: inst ? inst.deco.size : -1,
            docLen: doc.length,
            ptbSpans: (doc.match(/<span class="ptb/g) || []).length,
            docHead: doc.slice(0, 60)
          });
        };
        const tick = window.setInterval(() => {
          document.body.querySelectorAll(".cm-editor").forEach((el2) => {
            const ev = import_view.EditorView.findFromDOM(el2);
            if (!ev || seen.has(ev)) return;
            seen.add(ev);
            snap(ev, el2, "appeared");
          });
        }, 400);
        this.registerInterval(tick);
        const done = window.setTimeout(() => {
          window.clearInterval(tick);
          document.body.querySelectorAll(".cm-editor").forEach((el2) => {
            const ev = import_view.EditorView.findFromDOM(el2);
            if (ev) snap(ev, el2, "final");
          });
          const report = JSON.stringify(
            { version: this.manifest.version, hideMarkup: this.settings.hideMarkup, editors: rows },
            null,
            1
          );
          void navigator.clipboard.writeText(report);
          new Notice2(t("m.power_tables_debug_report_copied_to"));
        }, 12e3);
        this.register(() => window.clearTimeout(done));
      }
    });
    this.addSettingTab(new PowerTablesSettingTab(this.app, this));
    this.registerMarkdownPostProcessor((el2, ctx) => {
      const tables = el2.querySelectorAll("table");
      if (!tables.length) return;
      tables.forEach((table) => {
        const info = ctx.getSectionInfo(table) ?? ctx.getSectionInfo(el2);
        if (info) {
          table.setAttribute("data-ptb-start", String(info.lineStart));
          table.setAttribute("data-ptb-path", ctx.sourcePath);
        }
        table.querySelectorAll("td span.ptb, th span.ptb").forEach((s) => this.lift(s));
        this.applyFlagClasses(table);
      });
    });
    const observer = new MutationObserver(() => this.queueScan());
    observer.observe(document.body, { childList: true, subtree: true });
    this.register(() => observer.disconnect());
    this.queueScan();
    this.registerDomEvent(document, "click", (evt) => this.onDocClick(evt), { capture: true });
    this.registerDomEvent(document, "contextmenu", (evt) => this.onCellContextMenu(evt), { capture: true });
    this.registerDomEvent(
      document,
      "pointerdown",
      (evt) => {
        const cell = evt.target instanceof Element ? evt.target.closest("td, th") : null;
        this.rightPressCell = evt.button === 2 && cell?.closest(".markdown-rendered") ? cell : null;
      },
      { capture: true }
    );
    this.registerDomEvent(
      document,
      "pointerdown",
      (evt) => {
        const box2 = evt.target;
        if (!(box2 instanceof HTMLInputElement) || !box2.classList.contains("ptb-cbx")) return;
        evt.preventDefault();
        evt.stopPropagation();
        if (evt.button !== 0) return;
        const cell = box2.closest("td, th");
        if (!cell) return;
        box2.checked = !box2.checked;
        const checked = box2.checked;
        const apply = (tgt2) => {
          this.clickTarget = tgt2;
          void this.runPlan(
            { ...tgt2, editor: this.editorForPath(tgt2.path), fromCursor: false },
            (lines) => planSetChecked(lines, tgt2, checked)
          );
        };
        const tgt = this.targetFromCell(cell);
        if (tgt) apply(tgt);
        else void this.fallbackTargetFromCell(cell).then((fb) => fb && apply(fb));
      },
      { capture: true }
    );
    this.registerDomEvent(
      document,
      "click",
      (evt) => {
        if (evt.target instanceof HTMLInputElement && evt.target.classList.contains("ptb-cbx")) {
          evt.preventDefault();
          evt.stopPropagation();
        }
      },
      { capture: true }
    );
    this.registerDomEvent(document, "pointermove", (evt) => {
      if (this.resizing) return;
      const edge = this.headerEdgeAt(evt);
      if (this.edgeHover && this.edgeHover !== edge) {
        this.edgeHover.removeClass("ptb-col-edge");
        this.edgeHover = null;
      }
      if (edge) {
        edge.addClass("ptb-col-edge");
        this.edgeHover = edge;
      }
    });
    this.registerDomEvent(
      document,
      "pointerdown",
      (evt) => {
        const edge = this.headerEdgeAt(evt);
        if (!edge) return;
        evt.preventDefault();
        evt.stopPropagation();
        if (evt.detail >= 2) {
          void this.autoFitColumn(edge);
          return;
        }
        this.resizing = { th: edge, startX: evt.clientX, startW: edge.getBoundingClientRect().width, moved: false };
        const move = (ev) => {
          const rs = this.resizing;
          if (!rs) return;
          if (Math.abs(ev.clientX - rs.startX) > 2) rs.moved = true;
          const w = Math.max(48, Math.round(rs.startW + ev.clientX - rs.startX));
          rs.th.style.width = w + "px";
          rs.th.style.minWidth = w + "px";
        };
        const up = (ev) => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          const rs = this.resizing;
          this.resizing = null;
          if (!rs?.moved) return;
          const w = Math.max(48, Math.round(rs.startW + ev.clientX - rs.startX));
          void this.commitColumnWidth(rs.th, w);
        };
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
      },
      { capture: true }
    );
    this.registerDomEvent(
      document,
      "pointerdown",
      (evt) => {
        if (!(evt.target instanceof Element)) return;
        if (evt.target.closest(".ptb-panel, .ptb-toolbar, .ptb-tablebar, .ptb-stats, .ptb-fh, .menu, .modal")) return;
        if (evt.target.closest(".cm-table-widget, td, th")) this.dropStickySelection();
        else this.leaveTableContext();
      },
      { capture: true }
    );
    this.registerDomEvent(document, "pointerdown", (evt) => this.onGuideDown(evt), { capture: true });
    this.registerDomEvent(document, "pointerdown", (evt) => this.onFillDown(evt), { capture: true });
    this.registerDomEvent(document, "pointerdown", (evt) => this.onFunnelDown(evt), { capture: true });
    this.registerDomEvent(document, "pointerdown", (evt) => this.onDropDown(evt), { capture: true });
    this.registerDomEvent(document, "pointerdown", (evt) => {
      if (!this.filterMenu) return;
      if (evt.target instanceof Element && evt.target.closest(".ptb-fdrop, .ptb-funnel")) return;
      this.closeFilterMenu();
    });
    this.registerDomEvent(document, "focusin", (evt) => {
      if (evt.target instanceof Element && evt.target.closest(".cm-table-widget, td, th")) this.updatePanels();
    });
    this.registerPenHandlers();
    this.registerDomEvent(document, "copy", (evt) => this.onClipboardCopy(evt, false), { capture: true });
    this.registerDomEvent(document, "cut", (evt) => this.onClipboardCopy(evt, true), { capture: true });
    this.registerDomEvent(document, "paste", (evt) => this.onClipboardPaste(evt), { capture: true });
    this.registerDomEvent(document, "keydown", (evt) => {
      if (evt.key === "Escape" && this.filterMenu) {
        evt.preventDefault();
        evt.stopPropagation();
        this.closeFilterMenu();
        return;
      }
      if (this.filterMenu) return;
      if (this.onTableKeys(evt)) {
        evt.preventDefault();
        evt.stopPropagation();
        this.updatePanels();
      }
    }, { capture: true });
    this.registerDomEvent(document, "keyup", (evt) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab", "Enter"].includes(evt.key)) {
        this.dropStickySelection();
        if (!this.cursorInTable()) this.leaveTableContext();
        this.updatePanels();
      }
    });
    this.registerDomEvent(document, "pointerup", () => this.updatePanels());
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        this.dropStickySelection();
        this.updatePanels();
      })
    );
    this.registerEvent(
      this.app.workspace.on("editor-menu", (menu, editor) => {
        const cur = editor.getCursor("head");
        const row = parseRow(editor.getLine(cur.line));
        if (!row || row.isDelim) return;
        menu.addSeparator();
        this.addStructureItems(menu);
      })
    );
    this.registerEvent(this.app.workspace.on("url-menu", (menu) => this.addLinkCellItems(menu)));
    this.registerEvent(this.app.workspace.on("file-menu", (menu) => this.addLinkCellItems(menu)));
    this.registerEditorExtension(this.hiderExtension);
    this.registerEvent(
      this.app.workspace.on("editor-change", (_editor, info) => {
        if (info?.file) {
          this.scheduleRecalc(info.file.path);
          this.updatePanels();
        }
      })
    );
    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof import_obsidian2.TFile && file.extension === "md" && !this.remoteApplyInProgress(file.path)) this.scheduleRecalc(file.path);
      })
    );
    this.registerEvent(
      this.app.workspace.on("file-open", (file) => {
        if (file) this.scheduleRecalc(file.path, 100);
      })
    );
    this.register(() => {
      for (const t2 of this.recalcTimers.values()) window.clearTimeout(t2);
      this.recalcTimers.clear();
      if (this.startupRerenderTimer != null) window.clearTimeout(this.startupRerenderTimer);
      for (const bar of this.tableBars.values()) bar.destroy();
      this.tableBars.clear();
    });
    this.applyAppearance();
    this.registerEvent(
      this.app.workspace.on("css-change", () => {
        this.applyAppearance();
        this.rebuildPanels();
      })
    );
    this.app.workspace.onLayoutReady(() => {
      if (this.settings.openOnStart && !import_obsidian2.Platform.isMobileApp) void this.openPanel();
      this.rerenderReadingViewsAfterStartup();
    });
  }
  remoteApplyInProgress(path) {
    const pc = this.app.plugins?.plugins?.powerconnect;
    return pc?.isApplyingRemote?.(path) === true;
  }
  mobileStartupSettling() {
    const pc = this.app.plugins?.plugins?.powerconnect;
    return pc?.running === true || pc?.mobileStartupPending === true;
  }
  rerenderReadingViewsAfterStartup() {
    if (import_obsidian2.Platform.isMobileApp && this.mobileStartupSettling()) {
      this.startupRerenderTimer = window.setTimeout(() => {
        this.startupRerenderTimer = null;
        this.rerenderReadingViewsAfterStartup();
      }, 750);
      return;
    }
    const leaves = import_obsidian2.Platform.isMobileApp ? [this.app.workspace.getMostRecentLeaf()].filter((leaf) => leaf != null) : this.app.workspace.getLeavesOfType("markdown");
    for (const leaf of leaves) {
      const v = leaf.view;
      if (v instanceof import_obsidian2.MarkdownView && v.getMode() === "preview") {
        v.previewMode.rerender?.(true);
      }
    }
  }
  onunload() {
    this.closeToolbar();
    document.body.removeClass("ptb-striped", "ptb-compact", "ptb-cellrefs", "ptb-headerfill", "ptb-sticky");
    document.body.style.removeProperty("--ptb-header-fill");
    this.closeFilterMenu();
    document.body.querySelectorAll(".ptb-funnel, .ptb-drop").forEach((f) => f.remove());
    document.body.querySelectorAll(".ptb-hasdrop").forEach((c) => c.removeClass("ptb-hasdrop"));
    document.body.querySelectorAll(".ptb-databar, [data-ptb-icon]").forEach((c) => this.clearVisuals(c));
    document.body.querySelectorAll("tr.ptb-fhidden").forEach((r) => r.removeClass("ptb-fhidden"));
    document.body.querySelectorAll("td[data-ptb], th[data-ptb]").forEach((cell) => {
      cell.style.removeProperty("background-color");
      cell.removeAttribute("data-ptb");
    });
    document.body.querySelectorAll("td[data-ptb-b], th[data-ptb-b]").forEach((c) => c.removeAttribute("data-ptb-b"));
  }
  /* ---------------- cell background lifting ---------------- */
  queueScan() {
    if (this.scanQueued) return;
    this.scanQueued = true;
    window.requestAnimationFrame(() => {
      this.scanQueued = false;
      this.scanAll();
    });
  }
  scanAll() {
    document.body.querySelectorAll(".cm-editor").forEach((el2) => {
      const ev = import_view.EditorView.findFromDOM(el2);
      if (!ev) return;
      if (!ev.state.facet(hiderInstalled)) {
        ev.dispatch({ effects: import_state.StateEffect.appendConfig.of(this.hiderExtension) });
        return;
      }
      if (el2.closest("td, th") && ev.state.doc.length < 2e5) {
        const inst = ev.plugin(this.hiderView);
        if (inst && inst.deco.size === 0 && ev.state.doc.toString().includes('<span class="ptb')) {
          ev.dispatch({ effects: ptbPoke.of(null) });
        }
      }
    });
    document.body.querySelectorAll("td span.ptb, th span.ptb").forEach((s) => this.lift(s));
    document.body.querySelectorAll("td[data-ptb-b], th[data-ptb-b]").forEach((cell) => {
      if (!cell.querySelector("span.ptb[data-b]")) cell.removeAttribute("data-ptb-b");
    });
    document.body.querySelectorAll("td[data-ptb], th[data-ptb]").forEach((cell) => {
      const s = cell.querySelector("span.ptb");
      if (!s || !s.style.backgroundColor || s.classList.contains("ptb-hl")) {
        cell.style.removeProperty("background-color");
        cell.removeAttribute("data-ptb");
      }
    });
    this.applyColumnWidths();
    this.applyTableFlags();
    this.renderCheckboxes();
    this.renderFunnels();
    this.renderDrops();
    this.renderCellVisuals();
    this.renderGuides();
    this.renderFillHandle();
  }
  /* ---------------- reference guides (column letters + row numbers) ---------------- */
  /** Whether this table draws guides: its own override first, then the global setting. */
  guidesOn(tbl) {
    if (tbl.hasClass("ptb-t-guides")) return true;
    if (tbl.hasClass("ptb-t-noguides")) return false;
    return this.settings.cellRefs;
  }
  /** A table's rows in grid order, header first. */
  guideRows(tbl) {
    return Array.from(tbl.rows);
  }
  /**
   * Draw the guides as real elements rather than CSS counters.
   *
   * They used to be ::before content, which cannot be clicked: the press landed
   * on the header cell underneath and started editing it. As elements they are
   * their own click targets, so a letter selects its column and a number its
   * row, and a drag across them takes the span, the way a spreadsheet does.
   * Their text rides on a data attribute drawn by CSS, so the cell's
   * textContent stays exactly the cell's own text: the click paths match a
   * cell's text against the note to be sure they are editing the line they
   * think they are, and a letter mixed into it would fail every one of them.
   */
  renderGuides() {
    document.body.querySelectorAll(":is(.markdown-rendered, .cm-table-widget) table").forEach((tbl) => {
      const on = this.guidesOn(tbl);
      tbl.toggleClass("ptb-guided", on);
      if (!on) {
        tbl.querySelectorAll(".ptb-guide").forEach((g) => g.remove());
        return;
      }
      const rows = this.guideRows(tbl);
      rows.forEach((tr, r) => {
        const first = tr.cells[0];
        if (!first) return;
        this.ensureGuide(first, "row", r, String(r + 1));
        if (r > 0) return;
        Array.from(tr.cells).forEach((c, i) => this.ensureGuide(c, "col", i, colLetter(i)));
        this.ensureGuide(first, "all", 0, "");
      });
      tbl.querySelectorAll(".ptb-guide").forEach((g) => {
        const cell = g.closest("td, th");
        const inHeader = !!cell && cell.closest("tr") === rows[0];
        const keep = g.hasClass("ptb-gcol") ? inHeader : cell?.cellIndex === 0 && (g.hasClass("ptb-grow") || inHeader);
        if (!keep) g.remove();
      });
    });
  }
  /** Put one guide in its cell, or update the label it already has. Column
   *  letters go first in the cell so they sit above its text; the other two are
   *  positioned out of flow, so where they land in the cell doesn't matter. */
  ensureGuide(cell, kind, index, label) {
    const cls = kind === "col" ? "ptb-gcol" : kind === "row" ? "ptb-grow" : "ptb-gall";
    let el2 = cell.querySelector(`:scope > .${cls}`);
    if (!el2) {
      el2 = createDiv({ cls: `ptb-guide ${cls}` });
      if (kind === "col") cell.prepend(el2);
      else cell.append(el2);
    }
    if (el2.dataset.l !== label) el2.dataset.l = label;
    if (el2.dataset.i !== String(index)) el2.dataset.i = String(index);
    const tip = kind === "all" ? t("m.select_the_whole_table") : t("m.select_0_1_or_drag_to", kind === "col" ? t("m.column") : t("m.row"), label);
    if (el2.title !== tip) el2.title = tip;
  }
  /**
   * A press on a guide takes the whole column, the whole row, or, from the
   * corner box, the whole table, and keeps taking more while the pointer drags
   * along the rail. Shift extends the block the last press started instead of
   * beginning a new one. All three are what the same press does in Excel.
   */
  onGuideDown(evt) {
    if (evt.button !== 0 || !(evt.target instanceof Element)) return;
    if (this.pen || this.headerEdgeAt(evt)) return;
    const g = evt.target.closest(".ptb-guide");
    const table = g?.closest("table");
    if (!g || !table) return;
    evt.preventDefault();
    evt.stopPropagation();
    const view = this.viewForEl(table);
    if (view && this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView) !== view) {
      this.app.workspace.setActiveLeaf(view.leaf, { focus: true });
    }
    const kind = g.hasClass("ptb-gall") ? "all" : g.hasClass("ptb-gcol") ? "col" : "row";
    const index = Number(g.dataset.i ?? 0);
    const prev = this.guideAnchor;
    const anchor = evt.shiftKey && prev && prev.table === table && prev.kind === kind ? prev.index : index;
    this.guideAnchor = { table, kind, index: anchor };
    this.selectGuideBlock(table, kind, anchor, index, true);
    if (kind === "all") return;
    const rail = kind === "col" ? ".ptb-gcol" : ".ptb-grow";
    const move = (e) => {
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest(rail);
      if (!over || over.closest("table") !== table) return;
      this.selectGuideBlock(table, kind, anchor, Number(over.dataset.i ?? 0), false);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      this.updatePanels();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }
  /** Select the block a pair of guide indices covers. */
  selectGuideBlock(table, kind, from, to, focus) {
    const rows = this.guideRows(table);
    const cols = rows[0]?.cells.length ?? 0;
    if (!rows.length || !cols) return;
    const lo = Math.max(0, Math.min(from, to));
    const hi = Math.max(from, to);
    const block = kind === "col" ? { r1: 0, r2: rows.length - 1, c1: lo, c2: Math.min(hi, cols - 1) } : kind === "row" ? { r1: lo, r2: Math.min(hi, rows.length - 1), c1: 0, c2: cols - 1 } : { r1: 0, r2: rows.length - 1, c1: 0, c2: cols - 1 };
    this.clearGuidePaint();
    this.stickySel = null;
    if (!this.selectNative(table, block, focus)) {
      const own = this.docBlockTargets(table, block);
      if (own) {
        this.stickySel = own;
        this.paintBlock(table, block);
      } else {
        const cell = rows[block.r1]?.cells[block.c1];
        const t2 = cell ? this.targetFromCell(cell) : null;
        if (t2) this.clickTarget = t2;
      }
    }
    this.markGuides(table, block, kind);
    if (focus) this.updatePanels();
  }
  /**
   * Hand the block to Obsidian's own table selection.
   *
   * Worth doing rather than only painting one ourselves: the block then reads
   * as a selection to the editor, so copy, cut and Delete act on it, and the
   * plugin's existing selection reader picks it up with no second path to keep
   * in step. Every internal is checked before it is called, and false here
   * means the plugin selects the block its own way instead.
   */
  selectNative(tableEl, b, focus) {
    try {
      const t2 = this.acquireWidgetTable(tableEl);
      if (!t2?.getCellAt || !t2.selectCells) return false;
      if (focus) t2.receiveCellFocus?.(b.r1, b.c1);
      const from = t2.getCellAt(b.r1, b.c1);
      const to = t2.getCellAt(b.r2, b.c2);
      if (!from || !to || from === to) return false;
      t2.selectCells(from, to);
      return (t2.selectedCells?.length ?? 0) > 1;
    } catch {
      return false;
    }
  }
  /**
   * Obsidian's table object for a rendered table, if it will part with one.
   *
   * It exposes the object only through the cell being edited, so when the press
   * did not come from inside this table the cursor is placed in it first. That
   * is no detour: selecting a column makes its first cell the active one
   * anyway, which is what Obsidian's own column handle does.
   */
  acquireWidgetTable(tableEl) {
    const view = this.viewForEl(tableEl);
    if (!view?.file || view.getMode() === "preview") return null;
    const held = () => {
      const em = view.editMode ?? view.editor;
      const t2 = em?.tableCell?.table;
      return t2 && t2.tableEl === tableEl ? t2 : null;
    };
    const have = held();
    if (have) return have;
    const cm = view.editor.cm;
    if (!cm || !cm.dom.contains(tableEl)) return null;
    const start = cm.state.doc.lineAt(cm.posAtDOM(tableEl)).number - 1;
    view.editor.setCursor({ line: start, ch: 2 });
    return held();
  }
  /** The note view a rendered table sits in, whether or not it is the active
   *  one: a press has to act on the pane that holds the table. */
  viewForEl(el2) {
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!found && v instanceof import_obsidian2.MarkdownView && v.containerEl.contains(el2)) found = v;
    });
    return found;
  }
  /** A block in document coordinates, or null when nothing can act on it: no
   *  open editor for the file, or a table whose place in it can't be read. */
  docBlockTargets(table, b) {
    const stamped = table.getAttribute("data-ptb-start");
    const path = table.getAttribute("data-ptb-path");
    let start;
    let file;
    if (stamped != null && path) {
      start = parseInt(stamped, 10);
      file = path;
    } else {
      const view = this.viewForEl(table);
      const cm = view?.editor?.cm;
      if (!view?.file || !cm || !cm.dom.contains(table)) return null;
      try {
        start = cm.state.doc.lineAt(cm.posAtDOM(table)).number - 1;
      } catch {
        return null;
      }
      file = view.file.path;
    }
    const editor = this.editorForPath(file);
    if (!editor || Number.isNaN(start)) return null;
    const rows = this.guideRows(table);
    const hiddenLines = /* @__PURE__ */ new Set();
    for (let r = Math.min(b.r1, b.r2); r <= Math.max(b.r1, b.r2); r++) {
      if (rows[r]?.hasClass("ptb-fhidden")) hiddenLines.add(start + (r === 0 ? 0 : r + 1));
    }
    return { path: file, editor, targets: blockTargets(start, b), hiddenLines };
  }
  /** Shade a block the plugin selected itself. Obsidian paints its own
   *  selection, so this is only for the path where it would not take one. */
  paintBlock(table, b) {
    const rows = this.guideRows(table);
    for (let r = b.r1; r <= b.r2; r++) {
      for (let c = b.c1; c <= b.c2; c++) rows[r]?.cells[c]?.addClass("ptb-sel");
    }
  }
  /** Light the guides a block spans, the way a spreadsheet lights the letters
   *  and numbers of the selected range: the rail that was pressed solid, the
   *  one crossing it only tinted. */
  markGuides(table, b, kind) {
    table.querySelectorAll(".ptb-gcol").forEach((g) => {
      const on = Number(g.dataset.i) >= b.c1 && Number(g.dataset.i) <= b.c2;
      g.toggleClass("is-active", on);
      g.toggleClass("is-lead", on && kind !== "row");
    });
    table.querySelectorAll(".ptb-grow").forEach((g) => {
      const on = Number(g.dataset.i) >= b.r1 && Number(g.dataset.i) <= b.r2;
      g.toggleClass("is-active", on);
      g.toggleClass("is-lead", on && kind !== "col");
    });
  }
  /** Take back everything a guide selection drew. */
  clearGuidePaint() {
    document.body.querySelectorAll(".ptb-sel").forEach((c) => c.removeClass("ptb-sel"));
    document.body.querySelectorAll(".ptb-guide.is-active").forEach((g) => g.removeClasses(["is-active", "is-lead"]));
  }
  /* ---------------- the fill handle ---------------- */
  /**
   * The cell the handle hangs off: the bottom-right of whatever is selected,
   * or the one cell being worked in.
   *
   * Obsidian's own selected-cell objects carry the elements they were built
   * from, so in Live Preview the corner is asked of them rather than worked out
   * from coordinates. Failing that it is the plugin's own painted selection,
   * then Reading view's outlined cell.
   */
  handleAnchor() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (view && view.getMode() !== "preview") {
      const em = view.editMode ?? view.editor;
      const tc = em?.tableCell;
      const sel = tc?.table?.selectedCells;
      if (Array.isArray(sel) && sel.length) {
        let best = null;
        for (const raw of sel) {
          const c = raw;
          if (typeof c.row !== "number" || typeof c.col !== "number") continue;
          if (!best || c.row > best.row || c.row === best.row && c.col > best.col) {
            best = { row: c.row, col: c.col, el: c.el };
          }
        }
        if (best?.el instanceof HTMLTableCellElement) return best.el;
      }
      if (tc?.cell?.el instanceof HTMLTableCellElement) return tc.cell.el;
    }
    const painted = document.body.querySelectorAll("td.ptb-sel, th.ptb-sel");
    if (painted.length) return painted[painted.length - 1];
    return this.outlined?.closest("td, th") ?? null;
  }
  /** Keep the handle on the corner of whatever is selected now. Cheap enough to
   *  run from every panel refresh, which is what keeps it in step. */
  renderFillHandle() {
    const cell = this.settings.fillHandle ? this.handleAnchor() : null;
    const existing = document.body.querySelector(".ptb-fh");
    if (!cell || !cell.closest(":is(.markdown-rendered, .cm-table-widget) table")) {
      existing?.remove();
      return;
    }
    if (existing?.parentElement === cell) return;
    existing?.remove();
    cell.append(
      createDiv({
        cls: "ptb-fh",
        attr: { title: t("m.drag_to_fill_a_series_where") }
      })
    );
  }
  /** Grid row index of a doc line, given the table's first line: the inverse of
   *  the sum every fill and click path does in the other direction. */
  gridRowOfLine(start, line) {
    return line === start ? 0 : line - start - 1;
  }
  /**
   * Drag the handle. The pointer picks an axis by leaving the seed's rows or
   * its columns, the cells it would write are outlined as it goes, and a label
   * follows it reading the value that will land where it is, which is the one
   * part of Excel's handle that makes the rest legible.
   */
  onFillDown(evt) {
    if (evt.button !== 0 || !(evt.target instanceof Element)) return;
    if (!evt.target.closest(".ptb-fh")) return;
    const anchor = evt.target.closest("td, th");
    const table = anchor?.closest("table");
    if (!anchor || !table) return;
    evt.preventDefault();
    evt.stopPropagation();
    const sel = this.widgetSelection();
    const single = sel ? null : this.resolveTarget(true);
    const seed = sel ? sel.targets.map((t2) => ({ line: t2.line, col: t2.col })) : single ? [{ line: single.line, col: single.col }] : [];
    const path = sel?.path ?? single?.path;
    const editor = sel?.editor ?? single?.editor ?? (path ? this.editorForPath(path) : null);
    const anchorDoc = this.docCellFromDom(anchor);
    if (!seed.length || !path || !editor || !anchorDoc || anchorDoc.path !== path) return;
    const lines = editor.getValue().split("\n");
    const rows = this.guideRows(table);
    const anchorRow = rows.indexOf(anchor.closest("tr"));
    if (anchorRow < 0) return;
    const start = anchorDoc.line - (anchorRow === 0 ? 0 : anchorRow + 1);
    const seedRows = seed.map((s) => this.gridRowOfLine(start, s.line));
    const r1 = Math.min(...seedRows);
    const r2 = Math.max(...seedRows);
    const c1 = Math.min(...seed.map((s) => s.col));
    const c2 = Math.max(...seed.map((s) => s.col));
    const tip = document.body.createDiv({ cls: "ptb-fh-tip" });
    let dest = null;
    const clear = () => {
      table.querySelectorAll(".ptb-fh-to").forEach((c) => c.removeClass("ptb-fh-to"));
    };
    const move = (e) => {
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest("td, th");
      clear();
      dest = null;
      tip.toggleClass("is-shown", false);
      if (!over || over.closest("table") !== table) return;
      const row = rows.indexOf(over.closest("tr"));
      const col = over.cellIndex;
      if (row < 0) return;
      const rowFill = row < r1 || row > r2;
      const colFill = !rowFill && (col < c1 || col > c2);
      if (!rowFill && !colFill) return;
      const lo = rowFill ? Math.min(row, r1) : Math.min(col, c1);
      const hi = rowFill ? Math.max(row, r2) : Math.max(col, c2);
      for (let r = rowFill ? lo : r1; r <= (rowFill ? hi : r2); r++) {
        for (let c = colFill ? lo : c1; c <= (colFill ? hi : c2); c++) {
          if (r >= r1 && r <= r2 && c >= c1 && c <= c2) continue;
          rows[r]?.cells[c]?.addClass("ptb-fh-to");
        }
      }
      dest = { line: row === 0 ? start : start + row + 1, col };
      const text = dragFillPreview(lines, seed, dest);
      if (text == null) return;
      tip.setText(text || t("e.lbl_empty"));
      tip.toggleClass("is-shown", true);
      tip.style.left = e.clientX + 14 + "px";
      tip.style.top = e.clientY + 18 + "px";
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      clear();
      tip.remove();
      const to = dest;
      if (!to) return;
      void this.runPlan({ path, editor, fromCursor: false }, (ls) => planDragFill(ls, seed, to));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }
  /** Apply one table's appearance overrides (data-tbl on a header-cell span)
   *  as classes on the table element; CSS resolves them against the globals. */
  applyFlagClasses(tbl) {
    const tag = tbl.querySelector("span.ptb[data-tbl]")?.getAttribute("data-tbl") ?? "";
    const flags = parseTableFlagTag(tag);
    for (const f of TABLE_FLAGS) {
      tbl.toggleClass("ptb-t-" + f, flags[f] === true);
      tbl.toggleClass("ptb-t-no" + f, flags[f] === false);
    }
    this.applyTableView(tbl, tableViewFromTag(tag));
  }
  /** Enhanced: frozen first columns and hidden columns. Only the screen
   *  changes; the observer watches child lists, not attributes, so these
   *  writes cannot re-trigger the scan that called this. */
  applyTableView(tbl, view) {
    const had = tbl.hasAttribute("data-pte-view");
    if (!view.freeze && !view.hide.length && !had) return;
    if (view.freeze || view.hide.length) tbl.setAttribute("data-pte-view", "");
    else tbl.removeAttribute("data-pte-view");
    const rows = Array.from(tbl.querySelectorAll("tr"));
    const first = rows[0] ? Array.from(rows[0].children) : [];
    const lefts = [];
    let acc = 0;
    first.forEach((cell, c) => {
      lefts[c] = acc;
      if (!view.hide.includes(c)) acc += cell.offsetWidth;
    });
    for (const tr of rows) {
      Array.from(tr.children).forEach((cell, c) => {
        const hide = view.hide.includes(c);
        if (cell.hasClass("pte-col-hidden") !== hide) cell.toggleClass("pte-col-hidden", hide);
        const frozen = c < view.freeze && !hide;
        if (cell.hasClass("pte-frozen") !== frozen) cell.toggleClass("pte-frozen", frozen);
        const left = frozen ? `${lefts[c] ?? 0}px` : "";
        if (cell.style.left !== left) cell.style.left = left;
      });
    }
  }
  applyTableFlags() {
    document.body.querySelectorAll("table").forEach((tbl) => this.applyFlagClasses(tbl));
  }
  /* ---------------- AutoFilter (hides rows on screen; only the filter itself is stored) ---------------- */
  /** Whether this table draws its filter buttons: its own override first, then
   *  the global setting. */
  filtersOn(tbl) {
    if (tbl.hasClass("ptb-t-filters")) return true;
    if (tbl.hasClass("ptb-t-nofilters")) return false;
    return this.settings.filterRow;
  }
  renderFunnels() {
    document.body.querySelectorAll(":is(.markdown-rendered, .cm-table-widget) table").forEach((tbl) => {
      const on = this.filtersOn(tbl);
      if (!on) {
        if (tbl.querySelector(".ptb-funnel")) {
          tbl.querySelectorAll(".ptb-funnel").forEach((f) => f.remove());
          tbl.querySelectorAll(".ptb-hasfunnel").forEach((c) => c.removeClass("ptb-hasfunnel"));
          tbl.querySelectorAll("tr.ptb-fhidden").forEach((r) => r.removeClass("ptb-fhidden"));
        }
        return;
      }
      const head = tbl.rows[0];
      if (!head) return;
      Array.from(head.cells).forEach((cell, i) => this.ensureFunnel(cell, i));
      this.applyFilters(tbl);
    });
  }
  /** The funnel in a header cell. Excel puts it at the right-hand end of the
   *  header and marks it while that column is filtering, which is the only
   *  sign on screen that rows are missing. */
  ensureFunnel(cell, index) {
    let el2 = cell.querySelector(":scope > .ptb-funnel");
    if (!el2) {
      el2 = createDiv({ cls: "ptb-funnel" });
      (0, import_obsidian2.setIcon)(el2, "list-filter");
      cell.append(el2);
      cell.addClass("ptb-hasfunnel");
    }
    if (el2.dataset.i !== String(index)) el2.dataset.i = String(index);
    const f = this.filterOf(cell);
    el2.toggleClass("ptb-funnel-on", !!f);
    const tip = f ? t("m.filtered_0_click_to_change_it", filterLabel(f)) : t("m.filter_this_column_2");
    if (el2.title !== tip) el2.title = tip;
  }
  /** A column's filter, read off the header cell's own span. The markdown is
   *  the source of truth and the rendered span carries the attribute through,
   *  so nothing here has to go back to the file to know what is filtering. */
  filterOf(cell) {
    const span = cell.querySelector("span.ptb[data-flt]");
    return parseFilterTag(span?.getAttribute("data-flt") ?? null);
  }
  /**
   * Hide the rows that fail any column's filter.
   *
   * The text comes off the rendered cell because that is what is already here;
   * filteredRows reaches the same answer from the file, for SUBTOTAL and copy,
   * which have no DOM to read. The two agree because both route their text
   * through normalizeText, which resolves a wiki link to the alias it renders
   * as and strips emphasis, so markdown and rendered text arrive at the same
   * string. Hidden rows stay in the DOM, so the next pass can bring them back.
   */
  applyFilters(table) {
    const head = table.rows[0];
    if (!head) return;
    if (head.querySelector(".cm-editor")) return;
    const filters = Array.from(head.cells).map((c) => this.filterOf(c));
    const rows = Array.from(table.rows).slice(1);
    for (const row of rows) {
      let hide = false;
      for (let c = 0; c < filters.length && !hide; c++) {
        if (filters[c] && !filterHit(cellText2(row.cells[c]), filters[c])) hide = true;
      }
      row.toggleClass("ptb-fhidden", hide);
    }
  }
  /* ---------------- data bars and icon sets ---------------- */
  /**
   * Draw the conditional formats that are drawn rather than stored.
   *
   * Unlike the color-scale rule, which writes a resolved color into every
   * cell, nothing here is written to the note. A color survives the plugin
   * being removed and is worth storing for that; neither a bar nor an icon can
   * survive it at all, so storing one would buy nothing and would rewrite
   * every cell of the column each time any value in it changed.
   *
   * Both are measured over the rows on screen, so filtering a column re-scales
   * them to what is left rather than to rows nobody can see. They share this
   * pass because they need the same three things: the column's rule, its
   * visible cells, and the numbers in them.
   */
  renderCellVisuals() {
    document.body.querySelectorAll(":is(.markdown-rendered, .cm-table-widget) table").forEach((tbl) => {
      const head = tbl.rows[0];
      if (!head) return;
      const specs = Array.from(head.cells).map((c) => {
        const tag = c.querySelector("span.ptb[data-rule]")?.getAttribute("data-rule");
        const rules = tag ? parseRuleTags(tag) : [];
        return {
          bar: rules.find((r) => r.op === "bar")?.value ?? null,
          icon: rules.find((r) => r.op === "icon")?.value ?? null
        };
      });
      if (!specs.some((s) => s.bar || s.icon)) {
        if (tbl.querySelector(".ptb-databar, [data-ptb-icon]")) {
          tbl.querySelectorAll(".ptb-databar, [data-ptb-icon]").forEach((c) => this.clearVisuals(c));
        }
        return;
      }
      const rows = Array.from(tbl.rows).slice(1).filter((tr) => !tr.hasClass("ptb-fhidden"));
      for (let c = 0; c < specs.length; c++) {
        const cells = rows.map((tr) => tr.cells[c]).filter(Boolean);
        if (!specs[c].bar && !specs[c].icon) {
          cells.forEach((cell) => this.clearVisuals(cell));
          continue;
        }
        const values = cells.map((cell) => parseNumeric(cellText2(cell))?.value ?? null);
        const pcts = specs[c].bar ? barPercents(values) : null;
        const bands = specs[c].icon ? iconBands(values) : null;
        cells.forEach((cell, i) => {
          const pct = pcts?.[i];
          if (pct == null) this.clearBar(cell);
          else {
            const width = `${pct}%`;
            if (cell.style.getPropertyValue("--ptb-databar") !== width) cell.style.setProperty("--ptb-databar", width);
            if (cell.style.getPropertyValue("--ptb-databar-color") !== specs[c].bar) {
              cell.style.setProperty("--ptb-databar-color", specs[c].bar);
            }
            if (!cell.hasClass("ptb-databar")) cell.addClass("ptb-databar");
          }
          const band = bands?.[i];
          const want = band == null ? null : `${specs[c].icon}-${band}`;
          if (cell.getAttribute("data-ptb-icon") !== want) {
            if (want) cell.setAttribute("data-ptb-icon", want);
            else cell.removeAttribute("data-ptb-icon");
          }
        });
      }
    });
  }
  clearBar(cell) {
    if (!cell.hasClass("ptb-databar")) return;
    cell.removeClass("ptb-databar");
    cell.style.removeProperty("--ptb-databar");
    cell.style.removeProperty("--ptb-databar-color");
  }
  clearVisuals(cell) {
    this.clearBar(cell);
    if (cell.hasAttribute("data-ptb-icon")) cell.removeAttribute("data-ptb-icon");
  }
  /* ---------------- data validation (the column's list, as a picker) ---------------- */
  /**
   * Put a chevron in every cell of a column that has a list.
   *
   * The cell's own content is left exactly as it renders, colors and number
   * format included, and the chevron sits beside it. Replacing the cell with a
   * <select> would be less code and would throw away the thing this plugin is
   * for, which is what the cell looks like.
   */
  renderDrops() {
    document.body.querySelectorAll(":is(.markdown-rendered, .cm-table-widget) table").forEach((tbl) => {
      const head = tbl.rows[0];
      if (!head) return;
      const lists = Array.from(head.cells).map(
        (c) => listValues(c.querySelector("span.ptb[data-list]")?.getAttribute("data-list") ?? null)
      );
      const any = lists.some((l) => l.length);
      if (!any) {
        if (tbl.querySelector(".ptb-drop")) {
          tbl.querySelectorAll(".ptb-drop").forEach((d) => d.remove());
          tbl.querySelectorAll(".ptb-hasdrop").forEach((c) => c.removeClass("ptb-hasdrop"));
        }
        return;
      }
      for (const row of Array.from(tbl.rows).slice(1)) {
        for (let c = 0; c < lists.length; c++) {
          const cell = row.cells[c];
          if (!cell) continue;
          if (!lists[c].length) {
            cell.querySelector(":scope > .ptb-drop")?.remove();
            cell.removeClass("ptb-hasdrop");
            continue;
          }
          if (cell.querySelector(".cm-editor")) continue;
          if (cell.querySelector(":scope > .ptb-drop")) continue;
          const el2 = createDiv({ cls: "ptb-drop", attr: { title: t("m.pick_a_value_for_this_cell") } });
          (0, import_obsidian2.setIcon)(el2, "chevron-down");
          cell.append(el2);
          cell.addClass("ptb-hasdrop");
        }
      }
    });
  }
  /** A press on a chevron offers the column's values and never reaches the cell
   *  underneath, which would otherwise start editing it. */
  onDropDown(evt) {
    if (!(evt.target instanceof Element)) return;
    const el2 = evt.target.closest(".ptb-drop");
    if (!el2) return;
    evt.preventDefault();
    evt.stopPropagation();
    const cell = el2.closest("td, th");
    const table = cell?.closest("table");
    const head = table?.rows[0];
    if (!cell || !head) return;
    const values = listValues(
      head.cells[cell.cellIndex]?.querySelector("span.ptb[data-list]")?.getAttribute("data-list") ?? null
    );
    if (!values.length) return;
    const current2 = cellText2(cell);
    const menu = new import_obsidian2.Menu();
    for (const v of values) {
      menu.addItem(
        (i) => i.setTitle(v).setChecked(v === current2).onClick(() => void this.setCellFromList(cell, v))
      );
    }
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.clear")).setIcon("eraser").onClick(() => void this.setCellFromList(cell, "")));
    menu.showAtPosition({ x: evt.clientX, y: evt.clientY });
  }
  /** Write a picked value into its cell, keeping whatever the cell was wearing. */
  async setCellFromList(cell, value) {
    const apply = (tgt2) => void this.runPlan(
      { ...tgt2, editor: this.editorForPath(tgt2.path), fromCursor: false },
      (lines) => planSetCellValue(lines, tgt2, value)
    );
    const tgt = this.targetFromCell(cell);
    if (tgt) apply(tgt);
    else void this.fallbackTargetFromCell(cell).then((fb) => fb && apply(fb));
  }
  /* ---------------- cleanup ---------------- */
  async transposeTable() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planTranspose(lines, t2));
    if (!plan) {
      new Notice2(t("m.power_tables_that_table_has_nothing"));
      return;
    }
    new Notice2(t("m.transposed_0_row_1_formulas_were", plan.rows, plan.rows === 1 ? "" : "s"));
  }
  openDedupeModal() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const heads = this.headerTexts(t2);
    if (!heads.length) return;
    new DedupeModal(this.app, this, t2, heads).open();
  }
  async removeDuplicates(target, cols) {
    const plan = await this.runPlan(target, (lines) => planRemoveDuplicates(lines, target, cols));
    if (!plan) return;
    new Notice2(
      plan.removed ? t("m.0_duplicate_row_1_removed", plan.removed, plan.removed === 1 ? "" : "s") : t("m.no_duplicate_rows_on_those_columns")
    );
  }
  openSplitModal() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    new TextToColumnsModal(this.app, this, t2).open();
  }
  async textToColumns(target, delim) {
    const plan = await this.runPlan(target, (lines) => planTextToColumns(lines, target, delim));
    if (!plan) return;
    new Notice2(
      plan.added ? t("m.split_into_0_columns_1_cell", plan.added + 1, plan.split, plan.split === 1 ? "" : "s") : t("m.power_tables_nothing_in_that_column")
    );
  }
  openReplaceModal() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    new FindReplaceModal(this.app, this, t2).open();
  }
  async findReplace(target, find, replace, opts) {
    const plan = await this.runPlan(target, (lines) => planFindReplace(lines, target, find, replace, opts));
    if (!plan) return;
    new Notice2(plan.hits ? t("m.0_cell_1_changed", plan.hits, plan.hits === 1 ? "" : "s") : t("m.nothing_in_this_table_matched"));
  }
  /* ---------------- summarize ---------------- */
  openSummarizeModal() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const heads = this.headerTexts(t2);
    if (heads.length < 2) {
      new Notice2(t("m.power_tables_a_summary_needs_a"));
      return;
    }
    new SummarizeModal(this.app, this, t2, heads).open();
  }
  async summarize(target, group, value, fn) {
    const plan = await this.runPlan(target, (lines) => planSummarize(lines, target, group, value, fn));
    if (!plan) {
      new Notice2(t("m.power_tables_nothing_to_summarize_in"));
      return;
    }
    new Notice2(t("m.summary_inserted_0_group_1", plan.groups, plan.groups === 1 ? "" : "s"));
  }
  /** The targeted table's header texts, for naming columns in a dialog. */
  headerTexts(target) {
    const ed = target.editor ?? this.editorForPath(target.path);
    if (!ed) return [];
    const lines = ed.getValue().split("\n");
    const ln2 = locateLine(lines, target);
    if (ln2 == null) return [];
    const { start, delimIdx } = tableBounds(lines, ln2);
    if (delimIdx <= start) return [];
    const hr = parseRow(lines[start]);
    if (!hr || hr.isDelim) return [];
    return Array.from(
      { length: hr.cellCount },
      (_, c) => normalizeText(parseCellContent(hr.pieces[c + 1]).inner).trim()
    );
  }
  /** Which of the table's columns hold numbers, so a dialog can guess well. */
  numericColumns(target) {
    const ed = target.editor ?? this.editorForPath(target.path);
    if (!ed) return [];
    const lines = ed.getValue().split("\n");
    const ln2 = locateLine(lines, target);
    if (ln2 == null) return [];
    const { start, end, delimIdx } = tableBounds(lines, ln2);
    if (delimIdx < 0) return [];
    const hits = /* @__PURE__ */ new Map();
    for (let i = delimIdx + 1; i <= end; i++) {
      const r = parseRow(lines[i]);
      if (!r || r.isDelim) continue;
      for (let c = 0; c < r.cellCount; c++) {
        if (parseNumeric(parseCellContent(r.pieces[c + 1]).inner)) hits.set(c, (hits.get(c) ?? 0) + 1);
      }
    }
    return [...hits.keys()].sort((a, b) => a - b);
  }
  /** The dialog behind "Data validation…": the column's values, one per line. */
  openListModal() {
    const t2 = this.resolveTarget();
    if (t2) new DataValidationModal(this.app, this, t2).open();
  }
  /** The list stored on a target's column, read from the file. */
  columnList(target) {
    const ed = target.editor ?? this.editorForPath(target.path);
    return ed ? columnListAt(ed.getValue().split("\n"), target) : [];
  }
  /** What that column already holds, for seeding the list from it. */
  columnDistinctValues(target) {
    const ed = target.editor ?? this.editorForPath(target.path);
    return ed ? columnDistinct(ed.getValue().split("\n"), target) : [];
  }
  async setColumnList(values, target) {
    const plan = await this.runPlan(target, (lines) => planSetColumnList(lines, target, values));
    if (!plan) return;
    new Notice2(
      values.length ? t("m.0_value_1_on_this_column", values.length, values.length === 1 ? "" : "s") : t("m.list_removed_from_this_column")
    );
  }
  /* ---------------- keyboard range selection ---------------- */
  /** The cell the cursor is in, as the table element and its grid coordinates.
   *  Live Preview only: Reading view has no cursor to extend from. */
  focusedWidgetCell() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (!view || view.getMode() === "preview") return null;
    const em = view.editMode ?? view.editor;
    const tc = em?.tableCell;
    const table = tc?.table?.tableEl;
    const cell = tc?.cell;
    if (!(table instanceof HTMLTableElement) || !cell || typeof cell.row !== "number" || typeof cell.col !== "number") {
      return null;
    }
    return { table, row: cell.row, col: cell.col };
  }
  /**
   * Whether the caret has run out of text in the direction it is being pushed.
   *
   * This is what lets Shift+Left/Right mean two things without a mode. Inside a
   * cell's text it selects text, which is what it does everywhere else in
   * Obsidian and what people are entitled to expect; at the end of the text
   * there is nothing left to select, so the same key starts taking cells, which
   * is what it does in Excel. An empty cell is at both ends at once, so a fresh
   * table behaves like a grid straight away.
   */
  caretSpent(back) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return true;
    if (!sel.isCollapsed) return false;
    const range = sel.getRangeAt(0);
    const host = (range.startContainer instanceof Element ? range.startContainer : range.startContainer.parentElement)?.closest(".cm-content, td, th");
    if (!host) return true;
    const pre = document.createRange();
    pre.selectNodeContents(host);
    pre.setEnd(range.startContainer, range.startOffset);
    const before = pre.toString().length;
    return back ? before === 0 : before >= (host.textContent ?? "").length;
  }
  /**
   * Excel's selection keys, for the table the cursor is in.
   *
   * Shift+Up/Down always take cells: a table cell holds one line, so those keys
   * have no text meaning to take away. Shift+Left/Right defer to the text until
   * the caret runs out of it, and stop deferring entirely once a block is
   * selected, because then there is no single caret left to be considerate of.
   */
  onTableKeys(evt) {
    const at = this.focusedWidgetCell();
    if (!at) return false;
    const rows = this.guideRows(at.table);
    const cols = rows[0]?.cells.length ?? 0;
    if (!rows.length || !cols) return false;
    const mod = evt.ctrlKey || evt.metaKey;
    const last = rows.length - 1;
    if (mod && !evt.shiftKey && evt.key.toLowerCase() === "a") {
      const live2 = this.readWidgetSelection();
      if (live2 && live2.targets.length >= rows.length * cols) return false;
      this.keyAnchor = { table: at.table, row: 0, col: 0 };
      return this.selectNative(at.table, { r1: 0, c1: 0, r2: last, c2: cols - 1 }, false);
    }
    if (evt.key === " " && (mod || evt.shiftKey)) {
      if (!mod && !this.readWidgetSelection() && !this.caretSpent(false)) return false;
      const block2 = mod && evt.shiftKey ? { r1: 0, c1: 0, r2: last, c2: cols - 1 } : mod ? { r1: 0, c1: at.col, r2: last, c2: at.col } : { r1: at.row, c1: 0, r2: at.row, c2: cols - 1 };
      this.keyAnchor = { table: at.table, row: block2.r1, col: block2.c1 };
      return this.selectNative(at.table, block2, false);
    }
    const step = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    const d = step[evt.key];
    if (!d) return false;
    if (!evt.shiftKey && !mod) return false;
    const [dr, dc] = d;
    const live = this.readWidgetSelection();
    if (dc !== 0 && !live && !this.caretSpent(dc < 0)) return false;
    const anchor = live && this.keyAnchor && this.keyAnchor.table === at.table ? this.keyAnchor : { table: at.table, row: at.row, col: at.col };
    const head = this.keyHead(at.table, rows, cols, anchor, at, dr, dc, mod);
    if (!head) return false;
    if (!evt.shiftKey) {
      this.keyAnchor = { table: at.table, row: head.r, col: head.c };
      this.dropStickySelection();
      return this.focusCell(at.table, head.r, head.c);
    }
    this.keyAnchor = anchor;
    const block = {
      r1: Math.min(anchor.row, head.r),
      c1: Math.min(anchor.col, head.c),
      r2: Math.max(anchor.row, head.r),
      c2: Math.max(anchor.col, head.c)
    };
    if (block.r1 === block.r2 && block.c1 === block.c2) {
      this.dropStickySelection();
      return this.focusCell(at.table, block.r1, block.c1);
    }
    return this.selectNative(at.table, block, false);
  }
  /**
   * Where the head lands. A plain arrow steps one cell; with Ctrl it runs to the
   * edge of the data.
   *
   * Rows an AutoFilter is hiding are stepped over rather than through, so the
   * keys move between the rows on screen. Landing a selection edge on a row
   * that cannot be seen is the one outcome with nothing to recommend it.
   */
  keyHead(table, rows, cols, anchor, at, dr, dc, toEdge) {
    const live = this.readWidgetSelection();
    let hr = at.row;
    let hc = at.col;
    if (live) {
      const b = this.selectionBlock(table);
      if (b) {
        hr = anchor.row === b.r1 ? b.r2 : b.r1;
        hc = anchor.col === b.c1 ? b.c2 : b.c1;
      }
    }
    const shown = rows.map((tr, i) => i).filter((i) => i === 0 || !rows[i].hasClass("ptb-fhidden"));
    if (!shown.length) return null;
    if (toEdge) {
      const grid = shown.map((i) => Array.from({ length: cols }, (_, c) => cellText2(rows[i].cells[c])));
      const y2 = Math.max(0, shown.indexOf(hr));
      const p = edgeInDirection(grid, y2, hc, dr, dc);
      return { r: shown[p.r] ?? hr, c: p.c };
    }
    if (dc !== 0) return { r: hr, c: Math.max(0, Math.min(cols - 1, hc + dc)) };
    const y = shown.indexOf(hr);
    const next = Math.max(0, Math.min(shown.length - 1, (y < 0 ? 0 : y) + dr));
    return { r: shown[next], c: hc };
  }
  /** Put the cursor in one cell, which is a move rather than a selection. */
  focusCell(table, row, col) {
    try {
      const t2 = this.acquireWidgetTable(table);
      if (!t2?.receiveCellFocus) return false;
      t2.receiveCellFocus(row, col);
      return true;
    } catch {
      return false;
    }
  }
  /** The rectangle Obsidian's current selection covers, in grid coordinates. */
  selectionBlock(table) {
    const t2 = this.acquireWidgetTable(table);
    const sel = t2?.selectedCells;
    if (!Array.isArray(sel) || !sel.length) return null;
    const rs = [];
    const cs = [];
    for (const c of sel) {
      const rc = c;
      if (typeof rc.row === "number" && typeof rc.col === "number") {
        rs.push(rc.row);
        cs.push(rc.col);
      }
    }
    if (!rs.length) return null;
    return { r1: Math.min(...rs), c1: Math.min(...cs), r2: Math.max(...rs), c2: Math.max(...cs) };
  }
  /** Open the targeted column's filter from a command or a menu, where there is
   *  no funnel to have pressed. */
  openFilterForTarget() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const tbl = this.tableElForTarget(t2);
    const head = tbl?.rows[0];
    const cell = head?.cells[t2.col];
    if (!cell) {
      new Notice2(t("m.power_tables_turn_autofilter_on_for"));
      return;
    }
    this.openFilterMenu(cell, t2.col);
  }
  async clearFilters() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planClearFilters(lines, t2));
    if (!plan) return;
    new Notice2(
      plan.cleared ? t("m.0_column_filter_1_cleared", plan.cleared, plan.cleared === 1 ? "" : "s") : t("m.power_tables_no_filters_on_this")
    );
  }
  /** A press on a funnel opens that column's filter and never reaches the cell
   *  underneath, which would otherwise start editing the header. */
  onFunnelDown(evt) {
    if (!(evt.target instanceof Element)) return;
    const el2 = evt.target.closest(".ptb-funnel");
    if (!el2) return;
    evt.preventDefault();
    evt.stopPropagation();
    const cell = el2.closest("th, td");
    if (cell) this.openFilterMenu(cell, Number(el2.dataset.i ?? 0));
  }
  closeFilterMenu() {
    this.filterMenu?.remove();
    this.filterMenu = null;
  }
  /**
   * Excel's AutoFilter dropdown: sort, then either tick the values to keep or
   * give the column a condition.
   *
   * It commits on OK rather than on every tick, because a filter is stored in
   * the note and a write per checkbox would be a write per checkbox. That is
   * also what Excel does, so the shape is already familiar.
   */
  openFilterMenu(cell, index) {
    this.closeFilterMenu();
    const table = cell.closest("table");
    if (!table) return;
    const current2 = this.filterOf(cell);
    const root = document.body.createDiv({ cls: "ptb-fdrop" });
    this.filterMenu = root;
    const sorts = root.createDiv({ cls: "ptb-fsorts" });
    const sortBtn = (label, icon, dir) => {
      const b = sorts.createEl("button", { cls: "ptb-fbtn" });
      (0, import_obsidian2.setIcon)(b.createSpan({ cls: "ptb-fbtn-icon" }), icon);
      b.createSpan({ text: label });
      b.addEventListener("click", () => {
        this.closeFilterMenu();
        void this.withCell(cell, () => this.sortTable(dir));
      });
    };
    sortBtn(t("m.sort_a_z"), "arrow-down-az", "asc");
    sortBtn(t("m.sort_z_a"), "arrow-down-za", "desc");
    const counts = /* @__PURE__ */ new Map();
    for (const row of Array.from(table.rows).slice(1)) {
      const v = fltSafe(cellText2(row.cells[index]));
      counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    const ops = [
      ["values", t("m.filter_by_value")],
      ["contains", t("m.contains")],
      ["starts", t("m.begins_with_2")],
      ["ends", t("m.ends_with_2")],
      ["eq", t("m.equals")],
      ["gt", t("m.greater_than_2")],
      ["lt", t("m.less_than_2")],
      ["between", t("m.between_10_20")],
      ["empty", t("m.is_empty_2")],
      ["notempty", t("m.is_not_empty_2")]
    ];
    const sel = root.createEl("select", { cls: "ptb-fop" });
    for (const [value, label] of ops) sel.createEl("option", { value, text: label });
    sel.value = !current2 || current2.op === "in" || current2.op === "ex" ? "values" : current2.op;
    const cond = root.createDiv({ cls: "ptb-fcond" });
    const val = cond.createEl("input", { cls: "ptb-fval", attr: { type: "text", placeholder: t("m.value") } });
    if (current2 && current2.op !== "in" && current2.op !== "ex") val.value = current2.value;
    const listWrap = root.createDiv({ cls: "ptb-flistwrap" });
    const search = listWrap.createEl("input", {
      cls: "ptb-fsearch",
      attr: { type: "search", placeholder: t("m.search_values") }
    });
    const list2 = listWrap.createDiv({ cls: "ptb-flist" });
    const ticked = /* @__PURE__ */ new Set();
    for (const v of counts.keys()) {
      const shown = !current2 || current2.op === "in" || current2.op === "ex" ? filterHit(v, current2) : true;
      if (shown) ticked.add(v);
    }
    const boxes = /* @__PURE__ */ new Map();
    const allBox = list2.createEl("label", { cls: "ptb-fitem ptb-fall" });
    const allInput = allBox.createEl("input", { attr: { type: "checkbox" } });
    allBox.createSpan({ text: t("m.select_all") });
    const syncAll = () => {
      const visible = [...boxes].filter(([, b]) => !b.parentElement?.hasClass("ptb-fgone"));
      const on = visible.filter(([v]) => ticked.has(v)).length;
      allInput.checked = on === visible.length && !!visible.length;
      allInput.indeterminate = on > 0 && on < visible.length;
    };
    for (const [value, count] of counts) {
      const row = list2.createEl("label", { cls: "ptb-fitem" });
      const box3 = row.createEl("input", { attr: { type: "checkbox" } });
      box3.checked = ticked.has(value);
      row.createSpan({ cls: "ptb-fitem-t", text: value || t("e.lbl_blank") });
      row.createSpan({ cls: "ptb-fitem-n", text: String(count) });
      box3.addEventListener("change", () => {
        if (box3.checked) ticked.add(value);
        else ticked.delete(value);
        syncAll();
      });
      boxes.set(value, box3);
    }
    allInput.addEventListener("change", () => {
      for (const [v, b] of boxes) {
        if (b.parentElement?.hasClass("ptb-fgone")) continue;
        b.checked = allInput.checked;
        if (allInput.checked) ticked.add(v);
        else ticked.delete(v);
      }
      syncAll();
    });
    search.addEventListener("input", () => {
      const n = search.value.trim().toLowerCase();
      for (const [v, b] of boxes) {
        b.parentElement?.toggleClass("ptb-fgone", !!n && !v.toLowerCase().includes(n));
      }
      syncAll();
    });
    syncAll();
    const showValues = () => {
      const values = sel.value === "values";
      listWrap.toggleClass("ptb-fhide", !values);
      cond.toggleClass("ptb-fhide", values);
      val.toggleClass("ptb-fhide", sel.value === "empty" || sel.value === "notempty");
    };
    sel.addEventListener("change", showValues);
    showValues();
    const commit = (filter) => {
      this.closeFilterMenu();
      const apply = (tgt2) => void this.runPlan(
        { ...tgt2, editor: this.editorForPath(tgt2.path), fromCursor: false },
        (lines) => planSetColumnFilter(lines, tgt2, filter)
      );
      const tgt = this.targetFromCell(cell);
      if (tgt) apply({ ...tgt, col: index });
      else void this.fallbackTargetFromCell(cell).then((fb) => fb && apply({ ...fb, col: index }));
    };
    const foot = root.createDiv({ cls: "ptb-ffoot" });
    const clear = foot.createEl("button", { cls: "ptb-fbtn", text: t("m.clear") });
    clear.addEventListener("click", () => commit(null));
    const cancel = foot.createEl("button", { cls: "ptb-fbtn", text: t("m.cancel") });
    cancel.addEventListener("click", () => this.closeFilterMenu());
    const ok = foot.createEl("button", { cls: "ptb-fbtn mod-cta", text: "OK" });
    ok.addEventListener("click", () => {
      if (sel.value !== "values") {
        const op = sel.value;
        const v = op === "empty" || op === "notempty" ? "" : val.value.trim();
        commit(op !== "empty" && op !== "notempty" && !v ? null : { op, value: v });
        return;
      }
      const all = [...counts.keys()];
      const out = all.filter((v) => !ticked.has(v));
      if (!out.length) commit(null);
      else if (ticked.size <= out.length) commit({ op: "in", value: [...ticked].map(fltValue).join("~") });
      else commit({ op: "ex", value: out.map(fltValue).join("~") });
    });
    const r = cell.getBoundingClientRect();
    const box2 = root.getBoundingClientRect();
    const left = Math.max(6, Math.min(r.right - box2.width, window.innerWidth - box2.width - 6));
    const top = r.bottom + 4 + box2.height > window.innerHeight ? Math.max(6, r.top - box2.height - 4) : r.bottom + 4;
    root.style.left = `${left}px`;
    root.style.top = `${top}px`;
    search.focus();
  }
  /** Copy a span's background onto its <td>/<th> so the whole cell fills, like a
   *  spreadsheet, unless it's a text highlight (ptb-hl), which stays on the text. */
  lift(span) {
    const cell = span.closest("td, th");
    if (!cell) return;
    const b = span.getAttribute("data-b");
    if (b) {
      if (cell.getAttribute("data-ptb-b") !== b) cell.setAttribute("data-ptb-b", b);
    } else if (cell.hasAttribute("data-ptb-b")) {
      cell.removeAttribute("data-ptb-b");
    }
    for (const prop of ["text-align", "vertical-align", "padding", "white-space"]) {
      const v = span.style.getPropertyValue(prop);
      if (v) {
        if (cell.style.getPropertyValue(prop) !== v) cell.style.setProperty(prop, v);
        cell.setAttribute("data-pte-css", "");
      }
    }
    if (span.classList.contains("ptb-hl")) return;
    const bg = span.style.backgroundColor;
    if (!bg) return;
    if (cell.style.backgroundColor !== bg) cell.style.backgroundColor = bg;
    cell.setAttribute("data-ptb", "");
    span.setAttribute("data-lifted", "");
  }
  /** Apply data-w column widths from header-cell spans onto the header cells.
   *  Phones never pin: stored widths are desktop measurements, and a narrow
   *  screen reads best when columns shrink and text wraps to fit. Falling
   *  through to the removal branch also strips widths a pre-1.19.2 version
   *  of the plugin may have left on this device's DOM. */
  applyColumnWidths() {
    const pin = !import_obsidian2.Platform.isPhone;
    document.body.querySelectorAll("table").forEach((tbl) => {
      const firstRow = tbl.querySelector("tr");
      if (!firstRow) return;
      Array.from(firstRow.children).forEach((cellEl) => {
        const el2 = cellEl;
        const cellEd = el2.querySelector(".cm-editor");
        let w;
        if (cellEd) {
          const ev = import_view.EditorView.findFromDOM(cellEd);
          w = ev?.state.doc.toString().match(/data-w="(\d{2,4})"/)?.[1] ?? null;
          if (!w) return;
        } else {
          w = el2.querySelector("span.ptb[data-w]")?.getAttribute("data-w") ?? null;
        }
        if (pin && w && /^\d{2,4}$/.test(w)) {
          if (el2.style.width !== w + "px") {
            el2.style.width = w + "px";
            el2.style.minWidth = w + "px";
          }
          el2.setAttribute("data-ptb-w", "");
        } else if (el2.hasAttribute("data-ptb-w")) {
          el2.style.removeProperty("width");
          el2.style.removeProperty("min-width");
          el2.removeAttribute("data-ptb-w");
        }
      });
    });
  }
  /** Render a leading "[ ]"/"[x]" in a cell as a real checkbox (ticking it writes back). */
  renderCheckboxes() {
    document.body.querySelectorAll("table td, table th").forEach((cellEl) => {
      if (cellEl.querySelector(".cm-editor") || cellEl.querySelector("input.ptb-cbx")) return;
      const walker = document.createTreeWalker(cellEl, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node && !node.nodeValue?.trim()) node = walker.nextNode();
      if (!node?.nodeValue) return;
      const m = node.nodeValue.match(CHECKBOX_RE);
      if (!m) return;
      const box2 = createEl("input");
      box2.type = "checkbox";
      box2.className = "ptb-cbx";
      box2.checked = m[1] !== " ";
      node.nodeValue = node.nodeValue.slice(m[0].length);
      node.parentElement?.insertBefore(box2, node);
    });
  }
  /* ---------------- targeting ---------------- */
  /** Which row of the table this is. Every rendered row maps to a markdown
   *  line now that filtering injects nothing; a row hidden by a filter is
   *  still one of them, which is what keeps the guides numbering the file
   *  rather than the screen. */
  realRowIndex(tr) {
    return tr.rowIndex;
  }
  targetFromCell(cell) {
    const table = cell.closest("table");
    const start = table?.getAttribute("data-ptb-start");
    const path = table?.getAttribute("data-ptb-path");
    if (!table || start == null || !path) return null;
    const tr = cell.closest("tr");
    if (!tr) return null;
    const idx = this.realRowIndex(tr);
    if (idx == null) return null;
    const line = parseInt(start, 10) + (idx === 0 ? 0 : idx + 1);
    return { path, line, col: cell.cellIndex, expect: cell.textContent ?? "" };
  }
  /** The DOM table the Live Preview editor's cursor is currently inside, when
   *  Obsidian's table editor exposes one. Feature-detected like the rest. */
  targetTableEl() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (!view) return null;
    const em = view.editMode ?? view.editor;
    const tc = em?.tableCell;
    return tc?.table?.tableEl ?? null;
  }
  /**
   * "B3" for a rendered table cell, from the DOM alone, using the numbering
   * the gutter draws: the header row is 1 and body rows carry on.
   *
   * References are table-local, so a click in some other table would insert
   * one that quietly resolves against the formula's own table instead. The
   * caller passes the table it snapshotted when the formula was loaded; if it
   * cannot be matched, this returns null and the click just behaves normally.
   */
  refFromDomCell(cell, target, snapshot) {
    const table = cell.closest("table");
    if (!table) return null;
    if (snapshot) {
      if (table !== snapshot) return null;
    } else {
      const startAttr = table.getAttribute("data-ptb-start");
      if (startAttr == null || table.getAttribute("data-ptb-path") !== target.path) return null;
      const start = parseInt(startAttr, 10);
      if (target.line < start || target.line > start + table.rows.length) return null;
    }
    const tr = cell.closest("tr");
    if (!tr) return null;
    const idx = this.realRowIndex(tr);
    if (idx == null) return null;
    return `${colLetter(cell.cellIndex)}${idx + 1}`;
  }
  onDocClick(evt) {
    if (!(evt.target instanceof Element)) return;
    if (evt.target.closest(".ptb-toolbar") || evt.target.closest(".ptb-panel")) return;
    const cell = evt.target.closest("td, th");
    if (!cell || !cell.closest(".markdown-rendered")) return;
    const tgt = this.targetFromCell(cell);
    if (tgt) {
      this.clickTarget = tgt;
      if (this.toolbar || this.panels.size) this.setOutline(cell);
      this.updatePanels();
      return;
    }
    void this.fallbackTargetFromCell(cell).then((fb) => {
      if (!fb) return;
      this.clickTarget = fb;
      if (this.toolbar || this.panels.size) this.setOutline(cell);
      this.updatePanels();
    });
  }
  /** Stampless targeting: find the hosting note, count tables to this one, and match the row. */
  async fallbackTargetFromCell(cell) {
    let path = null;
    let hostEl = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!path && v instanceof import_obsidian2.MarkdownView && v.containerEl.contains(cell)) {
        path = v.file?.path ?? null;
        hostEl = v.containerEl;
      }
    });
    if (!path || !hostEl) return null;
    const table = cell.closest("table");
    const tr = cell.closest("tr");
    if (!table || !tr) return null;
    const tableIdx = Array.from(hostEl.querySelectorAll("table")).indexOf(table);
    if (tableIdx < 0) return null;
    const ed = this.editorForPath(path);
    let lines;
    if (ed) {
      lines = ed.getValue().split("\n");
    } else {
      const af = this.app.vault.getAbstractFileByPath(path);
      if (!(af instanceof import_obsidian2.TFile)) return null;
      lines = (await this.app.vault.cachedRead(af)).split("\n");
    }
    let idx = -1;
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
      const r = parseRow(lines[i]);
      const prev = i > 0 ? parseRow(lines[i - 1]) : null;
      const nxt = i + 1 < lines.length ? parseRow(lines[i + 1]) : null;
      if (r && !r.isDelim && !prev && nxt?.isDelim) {
        idx++;
        if (idx === tableIdx) {
          start = i;
          break;
        }
      }
    }
    if (start < 0) return null;
    const ri = this.realRowIndex(tr);
    if (ri == null) return null;
    const line = start + (ri === 0 ? 0 : ri + 1);
    return { path, line, col: cell.cellIndex, expect: cell.textContent ?? "" };
  }
  onCellContextMenu(evt) {
    if (!(evt.target instanceof Element)) return;
    const cell = evt.target.closest("td, th");
    if (!cell || !cell.closest(".markdown-rendered")) return;
    const tgt = this.targetFromCell(cell);
    if (tgt) {
      this.clickTarget = tgt;
    } else {
      void this.fallbackTargetFromCell(cell).then((fb) => {
        if (fb) {
          this.clickTarget = fb;
          this.updatePanels();
        }
      });
    }
    this.setOutline(cell);
    this.updatePanels();
    if (evt.target.closest("a.external-link, a.internal-link")) return;
    this.rightPressCell = null;
    evt.preventDefault();
    const menu = new import_obsidian2.Menu();
    this.addStructureItems(menu);
    menu.showAtMouseEvent(evt);
  }
  /** Append the table actions to the link menu Obsidian raised over one of our
   *  cells. Both events also fire for links nowhere near a table, so the
   *  remembered press is the gate, and it is spent on the first menu it fills. */
  addLinkCellItems(menu) {
    const cell = this.rightPressCell;
    this.rightPressCell = null;
    if (!cell) return;
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(t("m.edit_link")).setIcon("link").onClick(() => void this.withCell(cell, () => this.linkCell()))
    );
    this.addStructureItems(menu, cell);
  }
  /**
   * Run a menu action against the cell its menu was raised over.
   *
   * Obsidian's table editor holds focus wherever it already was when a
   * right-click lands on a link, since the link's own menu is what that click
   * is for. resolveTarget reads that focused cell first and is right to, for
   * every other caller: it is the cell the user is actually working in. Here
   * it is the last cell they typed in, which can be anywhere in the note, so
   * the action has to be told the cell instead of asking for it.
   */
  async withCell(cell, fn) {
    const tgt = cell ? this.targetFromCell(cell) ?? await this.fallbackTargetFromCell(cell) : null;
    if (!tgt) {
      await fn();
      return;
    }
    this.pinnedTarget = tgt;
    try {
      await fn();
    } finally {
      this.pinnedTarget = null;
    }
  }
  /**
   * Add one flyout to a menu, or the next best thing.
   *
   * Obsidian grows a flyout through MenuItem.setSubmenu(), which its own table
   * Row and Column menus use, but which is not in the published typings. An
   * Obsidian that ever stops offering it must not take these actions down with
   * it, so the parent turns into a heading and its items follow inline: the
   * flat menu this replaced, which was never wrong, only long.
   */
  flyout(menu, title, icon, fill) {
    let sub = null;
    menu.addItem((i) => {
      i.setTitle(title).setIcon(icon);
      const make = i.setSubmenu;
      if (typeof make === "function") sub = make.call(i);
      else i.setIsLabel(true);
    });
    fill(sub ?? menu);
  }
  /**
   * The cell a menu is being built for, resolved once.
   *
   * A menu is built in one pass and then sits on screen, so the ticks it
   * carries are read here rather than by each item asking again. The clicked
   * cell wins where there is one: see withCell for why the live reading is the
   * wrong cell for a menu raised over a link.
   */
  menuTarget(cell) {
    const clicked = cell ? this.targetFromCell(cell) : null;
    if (clicked) return { ...clicked, editor: this.editorForPath(clicked.path), fromCursor: false };
    return this.resolveTarget(true);
  }
  /**
   * The right-click menu, Excel's shape: the everyday actions flat at the top,
   * everything else behind a flyout.
   *
   * Excel puts thirty-odd actions in this menu and still fits on a laptop
   * screen, because only a handful of them are ever a single click deep. The
   * same list flat was eighteen rows and had no room to grow; grouped, it is
   * eleven rows and reaches most of what the panel can do.
   *
   * In Live Preview this rides on Obsidian's own editor menu, which already
   * carries Row and Column flyouts of its own. Insert and Delete stay anyway:
   * Obsidian drops those two flyouts as soon as several cells are selected,
   * and a menu that loses its insert and delete exactly when you have selected
   * something to act on is worse than a menu that repeats itself.
   */
  addStructureItems(menu, cell = null) {
    const run = (fn) => void this.withCell(cell, fn);
    const t2 = this.menuTarget(cell);
    const ed = t2 ? t2.editor ?? this.editorForPath(t2.path) : null;
    const lines = ed ? ed.getValue().split("\n") : null;
    const flags = lines && t2 ? tableFlagsAt(lines, t2) : {};
    const align = lines && t2 ? columnAlign(lines, t2) : null;
    menu.addItem((i) => i.setTitle(t("m.copy_cells")).setIcon("copy").onClick(() => run(() => this.copyCells())));
    menu.addItem((i) => i.setTitle(t("m.cut_cells")).setIcon("scissors").onClick(() => run(() => this.copyCells(true))));
    menu.addItem((i) => i.setTitle(t("m.paste_cells")).setIcon("clipboard-paste").onClick(() => run(() => this.pasteCells())));
    menu.addItem((i) => i.setTitle(t("m.paste_into_one_cell")).setIcon("clipboard-type").onClick(() => run(() => this.pasteIntoCell())));
    this.flyout(menu, t("m.paste_special"), "clipboard-list", (sub) => this.addPasteItems(sub, run));
    menu.addSeparator();
    this.flyout(menu, t("m.insert"), "plus", (sub) => {
      sub.addItem((i) => i.setTitle(t("m.row_above")).setIcon("arrow-up").onClick(() => run(() => this.insertRow("above"))));
      sub.addItem((i) => i.setTitle(t("m.row_below")).setIcon("arrow-down").onClick(() => run(() => this.insertRow("below"))));
      sub.addItem(
        (i) => i.setTitle(t("m.column_left")).setIcon("arrow-left").onClick(() => run(() => this.insertColumn("left")))
      );
      sub.addItem(
        (i) => i.setTitle(t("m.column_right")).setIcon("arrow-right").onClick(() => run(() => this.insertColumn("right")))
      );
      sub.addSeparator();
      sub.addItem((i) => i.setTitle(t("m.duplicate_row")).setIcon("copy").onClick(() => run(() => this.duplicateRow())));
      sub.addItem((i) => i.setTitle(t("m.totals_row")).setIcon("sigma").onClick(() => run(() => this.insertTotalsRow())));
    });
    this.flyout(menu, t("m.delete"), "trash", (sub) => {
      sub.addItem((i) => i.setTitle(t("m.row")).setIcon("trash").onClick(() => run(() => this.deleteRow())));
      sub.addItem((i) => i.setTitle(t("m.column")).setIcon("trash-2").onClick(() => run(() => this.deleteColumn())));
      sub.addSeparator();
      sub.addItem(
        (i) => i.setTitle(t("m.clear_cell_contents")).setIcon("eraser").onClick(() => run(() => this.clearContents(null)))
      );
    });
    this.flyout(menu, t("m.fill"), "arrow-down-to-line", (sub) => {
      sub.addItem((i) => i.setTitle(t("m.down")).setIcon("arrow-down-to-line").onClick(() => run(() => this.fill("down"))));
      sub.addItem((i) => i.setTitle(t("m.right")).setIcon("arrow-right-to-line").onClick(() => run(() => this.fill("right"))));
    });
    menu.addSeparator();
    this.flyout(menu, t("m.filter"), "list-filter", (sub) => {
      sub.addItem(
        (i) => i.setTitle(t("m.filter_by_this_cell_s_value")).setIcon("filter").onClick(() => run(() => this.filterByCellValue()))
      );
      sub.addItem(
        (i) => i.setTitle(t("m.filter_column")).setIcon("list-filter").onClick(() => run(() => this.openFilterForTarget()))
      );
      sub.addSeparator();
      sub.addItem((i) => i.setTitle(t("m.clear_filters")).setIcon("filter-x").onClick(() => run(() => this.clearFilters())));
    });
    this.flyout(menu, t("m.sort"), "arrow-down-az", (sub) => {
      sub.addItem((i) => i.setTitle(t("m.sort_a_z")).setIcon("arrow-down-az").onClick(() => run(() => this.sortTable("asc"))));
      sub.addItem((i) => i.setTitle(t("m.sort_z_a")).setIcon("arrow-down-za").onClick(() => run(() => this.sortTable("desc"))));
      sub.addSeparator();
      sub.addItem((i) => i.setTitle(t("m.move_row_up")).setIcon("arrow-up").onClick(() => run(() => this.moveRow(-1))));
      sub.addItem((i) => i.setTitle(t("m.move_row_down")).setIcon("arrow-down").onClick(() => run(() => this.moveRow(1))));
      sub.addItem((i) => i.setTitle(t("m.move_column_left")).setIcon("arrow-left").onClick(() => run(() => this.moveColumn(-1))));
      sub.addItem(
        (i) => i.setTitle(t("m.move_column_right")).setIcon("arrow-right").onClick(() => run(() => this.moveColumn(1)))
      );
    });
    menu.addSeparator();
    this.flyout(menu, t("m.format"), "hash", (sub) => {
      this.addNumberFormatItems(sub, run, this.currentCellRaw(t2) ?? "");
      sub.addSeparator();
      for (const [a, label, icon] of ALIGNMENTS) {
        sub.addItem(
          (i) => i.setTitle(label).setIcon(icon).setChecked(align === a).onClick(() => run(() => this.alignColumn(a)))
        );
      }
      sub.addSeparator();
      sub.addItem(
        (i) => i.setTitle(t("m.more_number_formats")).setIcon("settings-2").onClick(() => run(() => this.openFormatModal()))
      );
      sub.addItem((i) => i.setTitle(t("m.color_rules")).setIcon("wand-2").onClick(() => run(() => this.openRulesModal())));
    });
    this.flyout(menu, t("m.view"), "eye", (sub) => this.addViewItems(sub, flags, run));
    this.flyout(menu, t("m.table"), "table", (sub) => {
      sub.addItem(
        (i) => i.setTitle(t("m.prettify_table")).setIcon("align-justify").onClick(() => run(() => this.prettifyTable()))
      );
      sub.addItem(
        (i) => i.setTitle(t("m.auto_fit_column_widths")).setIcon("chevrons-right-left").onClick(() => run(() => this.autoFitColumnWidths()))
      );
      sub.addItem(
        (i) => i.setTitle(t("m.reset_column_width")).setIcon("move-horizontal").onClick(() => run(() => this.resetColumnWidth()))
      );
      sub.addSeparator();
      sub.addItem(
        (i) => i.setTitle(t("m.transpose_table")).setIcon("flip-horizontal-2").onClick(() => run(() => this.transposeTable()))
      );
      sub.addItem((i) => i.setTitle(t("m.copy_as_csv")).setIcon("copy").onClick(() => run(() => this.copyTableCsv())));
    });
    this.flyout(menu, t("e.menu_enhanced"), "sparkles", (sub) => this.enhanced.fillMenu(sub, (fn) => run(fn)));
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(t("m.edit_value_formula")).setIcon("function-square").onClick(() => run(() => this.openFormulaModal()))
    );
  }
  /**
   * Excel's "Filter by Selected Cell's Value": keep the rows whose cell in this
   * column reads the same as this one.
   *
   * The value is taken from the markdown and normalized exactly as filterHit
   * normalizes what it matches against, so a bolded, linked or colored cell
   * filters by what it reads as rather than by how it is stored.
   *
   * A table with AutoFilter off gets it turned on, which is what Excel does
   * when you filter a range that was not filtered before. It is also the only
   * honest outcome: nothing draws the funnels or hides the rows while the flag
   * is off, but SUBTOTAL and copy read the stored filter regardless, so the
   * alternative is a filter that changes the arithmetic and nothing on screen.
   */
  async filterByCellValue(target) {
    const t2 = target ?? this.resolveTarget();
    if (!t2) return;
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (!ed) return;
    const lines = ed.getValue().split("\n");
    const ln2 = locateLine(lines, t2);
    const row = ln2 == null ? null : parseRow(lines[ln2]);
    if (!row || row.isDelim) {
      this.cantLocate();
      return;
    }
    const col = Math.min(t2.col, row.cellCount - 1);
    const inner = parseCellContent(row.pieces[col + 1]).inner;
    const value = fltValue(normalizeText(inner).trim());
    if (!(tableFlagsAt(lines, t2).filters ?? this.settings.filterRow)) await this.toggleTableFlag("filters");
    const plan = await this.runPlan(t2, (ls) => planSetColumnFilter(ls, t2, { op: "in", value }));
    if (plan) new Notice2(t("m.filtering_0_by_1", colLetter(col), value === FLT_BLANK ? t("e.lbl_blank") : value));
  }
  setOutline(el2) {
    this.outlined?.removeClass("ptb-target");
    this.outlined = el2;
    el2?.addClass("ptb-target");
  }
  resolveTarget(silent = false) {
    if (this.pinnedTarget) {
      return { ...this.pinnedTarget, editor: this.editorForPath(this.pinnedTarget.path), fromCursor: false };
    }
    const active = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    const recent = this.app.workspace.getMostRecentLeaf();
    const view = active ?? (recent?.view instanceof import_obsidian2.MarkdownView ? recent.view : null);
    if (view && view.file && view.getMode() !== "preview") {
      const editor = view.editor;
      const wcell = this.widgetCellAt(view);
      if (wcell) {
        return { path: view.file.path, line: wcell.line, col: wcell.col, expect: null, editor, fromCursor: true };
      }
      const cur = editor.getCursor("head");
      const row = parseRow(editor.getLine(cur.line));
      if (row && !row.isDelim) {
        return {
          path: view.file.path,
          line: cur.line,
          col: colFromCh(row, cur.ch),
          expect: null,
          editor,
          fromCursor: true
        };
      }
      if (row && row.isDelim && !this.clickTarget) {
        if (!silent) new Notice2(t("m.power_tables_that_s_the_divider"));
        return null;
      }
    }
    if (this.clickTarget) {
      return { ...this.clickTarget, editor: this.editorForPath(this.clickTarget.path), fromCursor: false };
    }
    if (!silent) {
      new Notice2(t("m.power_tables_click_a_table_cell"));
    }
    return null;
  }
  /**
   * What the ref chip and formula bar should describe when several cells are
   * selected: the block, and its first cell as the thing an edit lands on.
   * Without this the display falls back to wherever the cursor drifted after
   * the last edit, which is both confusing to read and dangerous to type into.
   */
  selectionDisplay() {
    const sel = this.widgetSelection();
    if (!sel) return null;
    const lines = sel.editor.getValue().split("\n");
    const r1 = Math.min(...sel.targets.map((t2) => t2.line));
    const r2 = Math.max(...sel.targets.map((t2) => t2.line));
    const c1 = Math.min(...sel.targets.map((t2) => t2.col));
    const c2 = Math.max(...sel.targets.map((t2) => t2.col));
    const target = { path: sel.path, line: r1, col: c1, expect: null, editor: sel.editor, fromCursor: false };
    const rowNo = (line) => {
      let start = line;
      while (start > 0 && parseRow(lines[start - 1])) start--;
      let delim = -1;
      for (let i = start; i < lines.length; i++) {
        const rr = parseRow(lines[i]);
        if (!rr) break;
        if (rr.isDelim) {
          delim = i;
          break;
        }
      }
      return delim < 0 ? 1 : line < delim ? 1 : line - delim + 1;
    };
    const a = `${colLetter(c1)}${rowNo(r1)}`;
    const b = `${colLetter(c2)}${rowNo(r2)}`;
    const rows = r2 - r1 + 1;
    const cols = c2 - c1 + 1;
    return {
      target,
      ref: a === b ? a : `${a}:${b}`,
      summary: t("m.0_cells_selected_1_2", sel.targets.length, rows, cols)
    };
  }
  /** Cell reference ("B3") and summary for the panel header; null when nothing is targeted. */
  currentRef(target) {
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return null;
    const letter = colLetter(t2.col);
    let rowLabel = "?";
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (ed) {
      const lines = ed.getValue().split("\n");
      if (t2.line < lines.length) {
        let start = t2.line;
        while (start > 0 && parseRow(lines[start - 1])) start--;
        let delim = -1;
        for (let i = start; i < lines.length; i++) {
          const r = parseRow(lines[i]);
          if (!r) break;
          if (r.isDelim) {
            delim = i;
            break;
          }
        }
        rowLabel = delim < 0 ? "?" : t2.line < delim ? "1" : String(t2.line - delim + 1);
      }
    }
    return { ref: `${letter}${rowLabel}`, summary: t("m.column_0_row_1_1_1", letter, rowLabel) };
  }
  /** Map a table-widget cell (structural row/col) to doc coordinates: the
   *  widget's DOM anchor gives the table's first line, widget row 0 is the
   *  header, and body rows sit below the delimiter. Structural indices are
   *  stable, unlike character offsets or the main cursor, which Obsidian
   *  doesn't always keep in sync. All internals feature-detected. */
  widgetCellLine(em, table, row, col, view) {
    const cm = em?.cm;
    const tableEl = table?.tableEl;
    if (!cm || !tableEl || !tableEl.isConnected) return null;
    try {
      const startLine = cm.state.doc.lineAt(cm.posAtDOM(tableEl)).number - 1;
      const line = startLine + (row === 0 ? 0 : row + 1);
      const r = parseRow(view.editor.getLine(line) ?? "");
      if (!r || r.isDelim || col >= r.cellCount) return null;
      return { line, col };
    } catch {
      return null;
    }
  }
  /** The Live Preview table widget's focused cell, in doc coordinates. */
  widgetCellAt(view) {
    const em = view.editMode ?? view.editor;
    const tc = em?.tableCell;
    const cell = tc?.cell;
    if (!tc?.table || !cell || typeof cell.row !== "number" || typeof cell.col !== "number") return null;
    return this.widgetCellLine(em, tc.table, cell.row, cell.col, view);
  }
  /**
   * The table editor's multi-cell selection (2+ cells), as doc targets.
   *
   * Sticky on purpose. Applying a format rewrites the table's lines, Obsidian
   * re-renders the widget, and the widget drops selectedCells on the way
   * through, so the very next toolbar press would find nothing selected and
   * quietly act on one cell instead. Selecting a column and clicking 123 then
   * $ then Auto has to keep meaning the column. The remembered selection is
   * cleared by the gestures that genuinely start a new one, never by our own
   * edits, which is the distinction the live read cannot make.
   *
   * Rows an AutoFilter is hiding are dropped on the way out. Everything that
   * acts on a selection comes through here, and a selection can easily cover
   * rows the screen is not showing: pressing a column's guide letter takes the
   * whole column, and the keyboard can extend across a hidden row. Clearing,
   * coloring, formatting or totalling those would reach past what anyone can
   * see. Excel acts on the visible cells of a filtered range and so does this.
   */
  widgetSelection() {
    const live = this.readWidgetSelection();
    if (live) {
      this.stickySel = live;
      return this.visibleOnly(live);
    }
    const s = this.stickySel;
    if (!s) return null;
    const ed = this.editorForPath(s.path);
    const stillCells = !!ed && s.targets.every((t2) => {
      const r = parseRow(ed.getLine(t2.line) ?? "");
      return !!r && !r.isDelim && t2.col < r.cellCount;
    });
    if (!ed || !stillCells) {
      this.stickySel = null;
      return null;
    }
    return this.visibleOnly({ ...s, editor: ed });
  }
  /** The same selection with the hidden rows taken out. A selection that is
   *  entirely hidden is no selection: there is nothing on screen to act on. */
  visibleOnly(sel) {
    if (!sel.hiddenLines.size) return sel;
    const targets = sel.targets.filter((t2) => !sel.hiddenLines.has(t2.line));
    return targets.length ? { ...sel, targets } : null;
  }
  /** Forget the remembered selection: a new gesture is starting one. */
  dropStickySelection() {
    this.stickySel = null;
    this.clearGuidePaint();
  }
  /** Work has moved out of the table. Both remembered signals go, so nothing
   *  downstream can answer "still in a table" from a cell you have left. */
  leaveTableContext() {
    this.stickySel = null;
    this.clickTarget = null;
    this.guideAnchor = null;
    this.clearGuidePaint();
  }
  /** Whether the live cursor is on a table row, ignoring anything remembered.
   *  In Reading view there is no cursor, so this cannot answer and says so. */
  cursorInTable() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (!view || !view.file || view.getMode() === "preview") return true;
    if (this.widgetCellAt(view)) return true;
    const cur = view.editor.getCursor("head");
    return !!parseRow(view.editor.getLine(cur.line) ?? "");
  }
  readWidgetSelection() {
    const active = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    const recent = this.app.workspace.getMostRecentLeaf();
    const view = active ?? (recent?.view instanceof import_obsidian2.MarkdownView ? recent.view : null);
    if (!view || !view.file || view.getMode() === "preview") return null;
    const em = view.editMode ?? view.editor;
    const table = em?.tableCell?.table;
    const sel = table?.selectedCells;
    if (!table || !Array.isArray(sel) || sel.length < 2) return null;
    const targets = [];
    const rowsEl = table.tableEl instanceof HTMLTableElement ? table.tableEl.rows : null;
    const hiddenLines = /* @__PURE__ */ new Set();
    for (const c of sel) {
      const rc = c;
      if (typeof rc.row !== "number" || typeof rc.col !== "number") continue;
      const t2 = this.widgetCellLine(em, table, rc.row, rc.col, view);
      if (!t2) continue;
      targets.push({ ...t2, expect: null });
      if (rowsEl?.[rc.row]?.hasClass("ptb-fhidden")) hiddenLines.add(t2.line);
    }
    return targets.length >= 2 ? { path: view.file.path, editor: view.editor, targets, hiddenLines } : null;
  }
  /** Route a cell action: an explicit modifier wins, then the table editor's
   *  multi-cell selection (each selected cell at "cell" scope), then Apply-to. */
  async cellAction(evt, fn) {
    const forced = evt?.shiftKey ? "row" : evt && (evt.ctrlKey || evt.metaKey) ? "column" : null;
    const sel = forced ? null : this.widgetSelection();
    if (sel) {
      await this.runPlan(
        { path: sel.path, editor: sel.editor, fromCursor: false },
        (lines) => planMulti(lines, sel.targets, (ls, t3) => fn(ls, t3, "cell"))
      );
      return;
    }
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => fn(lines, t2, forced ?? this.uiScope));
  }
  editorForPath(path) {
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!found && v instanceof import_obsidian2.MarkdownView && v.file?.path === path && v.getMode() !== "preview") {
        found = v.editor;
      }
    });
    return found;
  }
  /* ---------------- applying colors ---------------- */
  applyFromUI(patch, evt) {
    if (typeof patch.bg === "string") {
      if (patch.hl) this.settings.lastHl = patch.bg;
      else this.settings.lastFill = patch.bg;
    }
    if (typeof patch.fg === "string") this.settings.lastText = patch.fg;
    void this.saveSettings();
    this.updatePanels();
    void this.cellAction(evt, (lines, t2, scope) => planEdits(lines, t2, patch, scope));
  }
  /** Per-table appearance overrides for the targeted table ({} = none).
   *  Reads the file when no editor is open (Reading view), so the panel
   *  reflects the note's stored overrides everywhere. */
  async tableFlags(target) {
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return {};
    const ed = t2.editor ?? this.editorForPath(t2.path);
    let lines;
    if (ed) {
      lines = ed.getValue().split("\n");
    } else {
      const af = this.app.vault.getAbstractFileByPath(t2.path);
      if (!(af instanceof import_obsidian2.TFile)) return {};
      lines = (await this.app.vault.cachedRead(af)).split("\n");
    }
    return tableFlagsAt(lines, t2);
  }
  /** Flip one appearance flag for the targeted table. The override lives in
   *  the markdown; when it lands back on the global default it's removed, so
   *  untouched tables keep following the global settings. */
  async toggleTableFlag(flag) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const s = this.settings;
    const globalOn = flag === "guides" ? s.cellRefs : flag === "striped" ? s.stripedRows : flag === "headerfill" ? s.fillHeaders : flag === "sticky" ? s.stickyHeaders : flag === "filters" ? s.filterRow : s.compactTables;
    const effective = (await this.tableFlags(t2))[flag] ?? globalOn;
    const next = !effective;
    await this.runPlan(t2, (lines) => planSetTableFlag(lines, t2, flag, next === globalOn ? null : next));
    this.scanAll();
    this.updatePanels();
  }
  /** Command-palette / mobile-toolbar version of tapping a swatch: apply the
   *  mode's most recent color at the panel's Apply-to scope. */
  applyLastColor(mode, evt = null) {
    const s = this.settings;
    const patch = mode === "fill" ? { bg: s.lastFill } : mode === "text" ? { fg: s.lastText } : { bg: s.lastHl, hl: true };
    this.applyFromUI(patch, evt);
  }
  /** Undo/redo the note, for the bar that stands in for the editor's toolbar
   *  while you are in a table. */
  editorUndo(redo) {
    const ed = this.resolveTarget(true)?.editor ?? this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView)?.editor;
    const e = ed;
    if (redo) e?.redo?.();
    else e?.undo?.();
  }
  /**
   * Format painter. The first press copies the targeted cell's look, the next
   * cell you click wears it. Colors, highlight, borders, and number format
   * travel; the value never does, which is the whole point of a painter.
   */
  togglePainter() {
    if (this.painterMode === "once") {
      this.painterMode = "locked";
      new Notice2(t("m.format_painter_locked_on_every_cell"));
      this.syncPainterChrome();
      this.updatePanels();
      return;
    }
    if (this.painterMode === "locked") {
      this.setPainterOff(t("m.format_painter_off"));
      return;
    }
    const t2 = this.resolveTarget();
    if (!t2) return;
    const raw = this.cellAttrsAt(t2);
    if (!raw) return;
    this.painter = raw;
    this.painterMode = "once";
    this.painterFrom = { line: t2.line, col: t2.col };
    const bare = raw.bg == null && raw.fg == null && raw.borders == null && raw.fmt == null;
    new Notice2(
      bare ? t("m.format_painter_on_holding_no_formatting") : t("m.format_painter_on_click_a_cell")
    );
    this.syncPainterChrome();
    this.updatePanels();
  }
  setPainterOff(msg) {
    this.painter = null;
    this.painterMode = "off";
    this.painterFrom = null;
    if (msg) new Notice2(msg);
    this.syncPainterChrome();
    this.updatePanels();
  }
  /** Body classes drive both the brush's own state and the cursor over cells,
   *  the same way the pen tool advertises itself. */
  syncPainterChrome() {
    document.body.toggleClass("ptb-painting", this.painterMode !== "off");
    document.body.toggleClass("ptb-painting-locked", this.painterMode === "locked");
  }
  /** The look of a cell, as a patch that can be applied to another. */
  cellAttrsAt(t2) {
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (!ed) return null;
    const lines = ed.getValue().split("\n");
    const located = locateLine(lines, t2);
    if (located == null) return null;
    const r = parseRow(lines[located]);
    if (!r || r.isDelim) return null;
    const p = parseCellContent(r.pieces[Math.min(t2.col, r.cellCount - 1) + 1]);
    return { bg: p.bg, fg: p.fg, hl: p.hl, borders: p.borders, fmt: p.fmt };
  }
  /** Link the targeted cell's text, or edit the link it already holds. */
  async linkCell() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const raw = (this.currentCellRaw(t2) ?? "").trim();
    const link = parseCellLink(raw);
    if (link) {
      new LinkCellModal(
        this.app,
        link.label,
        link.url,
        async (text, url) => void await this.commitCellValue(buildCellLink(text, url, link.kind), t2),
        // nothing to unlink on a plain URL: stripping the markup off it
        // would leave the same string it already is
        link.kind === "bare" ? null : async () => {
          await this.commitCellValue(link.label, t2);
          new Notice2(t("m.link_removed_the_text_stays"));
        }
      ).open();
      return;
    }
    if (!raw) {
      new Notice2(t("m.power_tables_put_some_text_in"));
      return;
    }
    new LinkCellModal(this.app, raw, "", async (text, url) => {
      await this.commitCellValue(buildCellLink(text, url), t2);
    }).open();
  }
  async styleText(style, evt) {
    await this.cellAction(evt, (lines, t2, scope) => planTextStyle(lines, t2, style, scope));
  }
  async toggleCheckbox(evt) {
    await this.cellAction(evt, (lines, t2, scope) => planToggleCheckbox(lines, t2, scope));
  }
  async resetColumnWidth() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planSetColumnWidth(lines, t2, null));
  }
  async prettifyTable() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planPrettify(lines, t2));
    if (!plan) return;
    new Notice2(plan.rows ? t("m.aligned_0_table_line_s", plan.rows) : t("m.power_tables_the_table_is_already"));
  }
  async commitColumnWidth(cell, width) {
    const tgt = this.targetFromCell(cell) ?? await this.fallbackTargetFromCell(cell);
    if (!tgt) return;
    await this.runPlan(
      { ...tgt, editor: this.editorForPath(tgt.path), fromCursor: false },
      (lines) => planSetColumnWidth(lines, tgt, width)
    );
  }
  /** The header cell whose right edge the pointer is on (the resize hot zone). */
  headerEdgeAt(evt) {
    if (import_obsidian2.Platform.isPhone) return null;
    if (!(evt.target instanceof Element)) return null;
    if (evt.target.closest(".ptb-funnel")) return null;
    const cell = evt.target.closest("th, td");
    if (!cell) return null;
    const tr = cell.closest("tr");
    if (!tr || tr.rowIndex !== 0) return null;
    if (!cell.closest(".markdown-rendered") && !cell.closest(".cm-table-widget")) return null;
    const r = cell.getBoundingClientRect();
    if (evt.clientX >= r.right - EDGE_GRAB && evt.clientX <= r.right + 2) return cell;
    if (evt.clientX <= r.left + EDGE_GRAB && evt.clientX >= r.left - 2) {
      const prev = cell.previousElementSibling;
      return prev instanceof HTMLTableCellElement ? prev : null;
    }
    return null;
  }
  /** Excel's AutoFit: measure every column's widest unwrapped content on the
   *  rendered table and store those widths, so each column ends up at the
   *  smallest size that still shows all of its data. */
  async autoFitColumnWidths() {
    if (import_obsidian2.Platform.isPhone) {
      new Notice2(t("m.power_tables_phones_ignore_stored_column"));
      return;
    }
    const t2 = this.resolveTarget();
    if (!t2) return;
    const tbl = this.tableElForTarget(t2);
    const widths = tbl ? this.measureColumnWidths(tbl) : [];
    if (!widths.length) {
      new Notice2(t("m.power_tables_auto_fit_needs_the"));
      return;
    }
    const plan = await this.runPlan(t2, (lines) => planAutoFitColumnWidths(lines, t2, widths));
    if (!plan) return;
    new Notice2(
      plan.edits.length ? t("m.auto_fit_0_column_1_sized", widths.length, widths.length === 1 ? "" : "s") : t("m.power_tables_the_columns_already_fit")
    );
  }
  /** Auto-fit a single column from a double-click on its header's resize edge. */
  async autoFitColumn(cell) {
    const tbl = cell.closest("table");
    const w = tbl ? this.measureColumnWidths(tbl)[cell.cellIndex] : void 0;
    if (w == null) return;
    const tgt = this.targetFromCell(cell) ?? await this.fallbackTargetFromCell(cell);
    if (!tgt) return;
    await this.runPlan(
      { ...tgt, editor: this.editorForPath(tgt.path), fromCursor: false },
      (lines) => planSetColumnWidth(lines, tgt, w)
    );
  }
  /** Natural no-wrap width of every column, in px. The momentary ptb-measure
   *  class lets each column shrink-wrap its widest content; it's added and
   *  removed within one task, before the browser ever paints, so nothing
   *  flashes on screen. */
  measureColumnWidths(tbl) {
    const firstRow = tbl.querySelector("tr");
    if (!firstRow) return [];
    const pinned = Array.from(tbl.querySelectorAll("td[style*='width'], th[style*='width']")).map(
      (el2) => [el2, el2.style.width]
    );
    for (const [el2] of pinned) el2.style.removeProperty("width");
    tbl.addClass("ptb-measure");
    try {
      return Array.from(firstRow.children).map((c) => Math.ceil(c.getBoundingClientRect().width) + 2);
    } finally {
      tbl.removeClass("ptb-measure");
      for (const [el2, w] of pinned) el2.style.width = w;
    }
  }
  /** The rendered <table> showing the target's markdown table: Live Preview
   *  widgets are matched by their position in the doc, Reading-view tables by
   *  the stamps the post-processor left. Hidden panes measure as zero-width
   *  and are skipped. */
  tableElForTarget(t2) {
    const contains = (tbl, start) => {
      const rows = tbl.querySelectorAll("tr").length;
      return t2.line >= start && t2.line <= start + rows;
    };
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (found || !(v instanceof import_obsidian2.MarkdownView) || v.file?.path !== t2.path || v.getMode() === "preview") return;
      const em = v.editMode ?? v.editor;
      const cm = em?.cm;
      if (!cm) return;
      for (const el2 of Array.from(v.containerEl.querySelectorAll("table"))) {
        const tbl = el2;
        if (!tbl.closest(".cm-table-widget") || !tbl.getBoundingClientRect().width) continue;
        try {
          if (contains(tbl, cm.state.doc.lineAt(cm.posAtDOM(tbl)).number - 1)) {
            found = tbl;
            return;
          }
        } catch {
        }
      }
    });
    if (found) return found;
    for (const el2 of Array.from(document.body.querySelectorAll("table[data-ptb-start]"))) {
      const tbl = el2;
      const start = parseInt(tbl.getAttribute("data-ptb-start") ?? "", 10);
      if (tbl.getAttribute("data-ptb-path") === t2.path && !Number.isNaN(start) && tbl.getBoundingClientRect().width && contains(tbl, start)) {
        return tbl;
      }
    }
    return null;
  }
  async alignColumn(align, snapshot) {
    const sel = snapshot ?? this.widgetSelection();
    if (sel) {
      const cols = [...new Set(sel.targets.map((t3) => t3.col))];
      if (this.alignViaWidget(sel.path, cols, align)) return;
      await this.runPlan(
        { path: sel.path, editor: sel.editor, fromCursor: false },
        (lines) => planMulti(
          lines,
          cols.map((c) => ({ line: sel.targets[0].line, col: c, expect: null })),
          (ls, t3) => planAlign(ls, t3, align)
        )
      );
      return;
    }
    const t2 = this.resolveTarget();
    if (!t2) return;
    if (t2.fromCursor && this.alignViaWidget(t2.path, [t2.col], align)) return;
    await this.runPlan(t2, (lines) => planAlign(lines, t2, align));
  }
  /** Live Preview's table widget caches column alignment when it is built and
   *  never re-parses the delimiter row on outside edits, it even serializes
   *  the stale cache back over them on its next write. While a cell editor is
   *  active, go through the widget's own setAlignment (updates the DOM, the
   *  cache, and the markdown in one step); rewriting the delimiter row stays
   *  the fallback for source mode and Reading view, where no widget is alive. */
  alignViaWidget(path, cols, align) {
    const views = [];
    const active = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (active) views.push(active);
    const recent = this.app.workspace.getMostRecentLeaf();
    if (recent?.view instanceof import_obsidian2.MarkdownView) views.push(recent.view);
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.view instanceof import_obsidian2.MarkdownView) views.push(leaf.view);
    });
    for (const view of views) {
      if (view.file?.path !== path || view.getMode() === "preview") continue;
      const em = view.editMode ?? view.editor;
      const table = em?.tableCell?.table;
      if (!table || typeof table.setAlignment !== "function" || !Array.isArray(table.alignments)) continue;
      if (cols.some((c) => c >= table.alignments.length)) continue;
      const rtl = table.tableEl ? getComputedStyle(table.tableEl).direction === "rtl" : false;
      try {
        table.setAlignment(cols, alignToLogical(align, rtl));
      } catch {
        continue;
      }
      this.updatePanels();
      return true;
    }
    return false;
  }
  async formatNumber(fmt2, evt) {
    await this.cellAction(evt, (lines, t2, scope) => planFormatNumber(lines, t2, fmt2, scope));
  }
  /** One-shot format at the Apply-to scope; for row/column, `sticky` also
   *  writes (or clears) the auto-reapply marker. A multi-cell selection wins
   *  at cell scope and formats every selected cell. The Format cells dialog
   *  passes the target it pinned at open: by Apply-click time the modal owns
   *  focus and the table widget has dropped its cell, so a live re-resolve
   *  comes back empty and the apply used to silently do nothing. */
  async applyFormat(spec, sticky, target) {
    const scope = this.uiScope;
    const sel = scope === "cell" ? this.widgetSelection() : null;
    if (sel) {
      await this.runPlan(
        { path: sel.path, editor: sel.editor, fromCursor: false },
        (lines) => planMulti(lines, sel.targets, (ls, t3) => planFormatCells(ls, t3, spec, "cell"))
      );
      return;
    }
    const t2 = target ?? this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planFormatCells(lines, t2, spec, scope));
    if (scope === "row" || scope === "column") {
      await this.runPlan(t2, (lines) => planStickyFormat(lines, t2, sticky ? fmtToTag(spec) : null, scope));
    }
  }
  /** The sticky format tag already stored for the target's Apply-to row/column, if any. */
  currentStickyTag(target) {
    const scope = this.uiScope;
    if (scope !== "row" && scope !== "column") return null;
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return null;
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (!ed) return null;
    const lines = ed.getValue().split("\n");
    const ln2 = locateLine(lines, t2);
    if (ln2 == null) return null;
    if (scope === "column") {
      const { start } = tableBounds(lines, ln2);
      const hr = parseRow(lines[start]);
      if (!hr || hr.isDelim) return null;
      const col = Math.min(t2.col, hr.cellCount - 1);
      return parseCellContent(hr.pieces[col + 1]).fmt;
    }
    const r = parseRow(lines[ln2]);
    if (!r || r.isDelim) return null;
    for (let c = 0; c < r.cellCount; c++) {
      const f = parseCellContent(r.pieces[c + 1]).fmt;
      if (f?.startsWith("row:")) return f.slice(4);
    }
    return null;
  }
  openFormatModal() {
    new FormatCellsModal(this.app, this).open();
  }
  async applyBorders(action) {
    await this.cellAction(null, (lines, t2, scope) => planBorders(lines, t2, action, scope));
  }
  /* ---------------- Draw Borders ---------------- */
  /**
   * A clicked table cell in document coordinates, in either view. Reading view
   * has the post-processor's stamp to go on; Live Preview has none, so the
   * table's own position in the document is asked of CodeMirror and the row
   * and column come from the DOM.
   */
  docCellFromDom(cell) {
    const tr = cell.closest("tr");
    const table = cell.closest("table");
    if (!tr || !table) return null;
    const idx = this.realRowIndex(tr);
    if (idx == null) return null;
    const stamped = table.getAttribute("data-ptb-start");
    const path = table.getAttribute("data-ptb-path");
    const lineFor = (start) => start + (idx === 0 ? 0 : idx + 1);
    if (stamped != null && path) return { path, line: lineFor(parseInt(stamped, 10)), col: cell.cellIndex };
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (!view?.file) return null;
    const cm = view.editor.cm;
    if (!cm) return null;
    try {
      const start = cm.state.doc.lineAt(cm.posAtDOM(table)).number - 1;
      return { path: view.file.path, line: lineFor(start), col: cell.cellIndex };
    } catch {
      return null;
    }
  }
  /** Which edge of a cell the pointer is nearest, for the pen that draws one
   *  edge at a time. Whichever side it is closest to wins. */
  nearestEdge(cell, x, y) {
    const r = cell.getBoundingClientRect();
    const d = { top: y - r.top, bottom: r.bottom - y, left: x - r.left, right: r.right - x };
    return Object.keys(d).reduce((a, b) => d[b] < d[a] ? b : a);
  }
  /** Arm or disarm a drawing tool. Toggling the armed one off is how you stop,
   *  as is Escape. */
  setPen(tool) {
    this.pen = this.pen?.tool === tool ? null : tool ? { tool } : null;
    document.body.toggleClass("ptb-drawing", !!this.pen);
    document.body.toggleClass("ptb-drawing-erase", this.pen?.tool === "erase");
    new Notice2(
      this.pen ? t("e.pen_hint", this.pen.tool === "erase" ? t("m.erase") : this.pen.tool === "grid" ? t("m.draw_grid") : t("m.draw_border")) : t("m.border_pen_off")
    );
  }
  /** Collect a stroke while the pen is armed and commit it in one edit. */
  registerPenHandlers() {
    let stroke = [];
    let path = null;
    let drawing = false;
    const at = (e) => {
      if (!(e.target instanceof Element)) return null;
      const cell = e.target.closest("td, th");
      if (!cell || !cell.closest("table")) return null;
      const doc = this.docCellFromDom(cell);
      if (!doc) return null;
      const edge = this.pen?.tool === "border" ? this.nearestEdge(cell, e.clientX, e.clientY) : void 0;
      return { doc, edge };
    };
    const add = (e) => {
      const hit = at(e);
      if (!hit) return;
      if (path && hit.doc.path !== path) return;
      path = hit.doc.path;
      const key = `${hit.doc.line}:${hit.doc.col}:${hit.edge ?? ""}`;
      if (stroke.some((s) => `${s.line}:${s.col}:${s.edge ?? ""}` === key)) return;
      stroke.push({ line: hit.doc.line, col: hit.doc.col, edge: hit.edge });
    };
    this.registerDomEvent(
      document,
      "pointerdown",
      (e) => {
        if (!this.pen || !at(e)) return;
        e.preventDefault();
        e.stopPropagation();
        drawing = true;
        stroke = [];
        path = null;
        add(e);
      },
      { capture: true }
    );
    this.registerDomEvent(document, "pointermove", (e) => {
      if (drawing && this.pen) add(e);
    });
    this.registerDomEvent(document, "pointerup", () => {
      if (!drawing) return;
      drawing = false;
      const pen = this.pen;
      const cells = stroke;
      const p = path;
      stroke = [];
      if (!pen || !p || !cells.length) return;
      const spec = {
        tool: pen.tool,
        weight: this.settings.penStyle,
        color: this.settings.penColor === "default" ? null : this.settings.penColor
      };
      void this.runPlan(
        { path: p, editor: this.editorForPath(p), fromCursor: false },
        (lines) => planDrawBorders(lines, cells, spec)
      );
    });
    this.registerDomEvent(document, "keydown", (e) => {
      if (e.key === "Escape" && this.pen) this.setPen(null);
      if (e.key === "Escape" && this.painterMode !== "off") this.setPainterOff(t("m.format_painter_off"));
    });
  }
  /** The pen's colour, as its own menu: this Obsidian has no submenu API. */
  showLineColorMenu(evt, at) {
    const pos = at ?? this.menuAnchor(evt);
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.line_color")).setIsLabel(true));
    const pick = (value, label) => menu.addItem(
      (i) => i.setTitle(label).setChecked(this.settings.penColor === value).onClick(async () => {
        this.settings.penColor = value;
        await this.saveSettings();
      })
    );
    pick("default", t("m.default"));
    for (const c of BORDER_COLORS) pick(c, c[0].toUpperCase() + c.slice(1));
    menu.showAtPosition(pos);
  }
  showLineStyleMenu(evt, at) {
    const pos = at ?? this.menuAnchor(evt);
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.line_style")).setIsLabel(true));
    const styles = [
      ["thin", t("m.thin")],
      ["thick", t("m.thick")],
      ["double", t("m.double")],
      ["dashed", t("m.dashed")],
      ["dotted", t("m.dotted")]
    ];
    for (const [w, label] of styles) {
      menu.addItem(
        (i) => i.setTitle(label).setChecked(this.settings.penStyle === w).onClick(async () => {
          this.settings.penStyle = w;
          await this.saveSettings();
        })
      );
    }
    menu.showAtPosition(pos);
  }
  showBordersMenu(evt, at) {
    const menu = new import_obsidian2.Menu();
    const scope = this.uiScope;
    menu.addItem((i) => i.setTitle(t("m.borders")).setIsLabel(true));
    const items = [
      ["bottom", t("m.bottom_border"), "panel-bottom"],
      ["top", t("m.top_border"), "panel-top"],
      ["left", t("m.left_border"), "panel-left"],
      ["right", t("m.right_border"), "panel-right"]
    ];
    for (const [action, title, icon] of items) {
      menu.addItem((i) => i.setTitle(title).setIcon(icon).onClick(() => void this.applyBorders(action)));
    }
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.no_border")).setIcon("box-select").onClick(() => void this.applyBorders("none")));
    menu.addItem((i) => i.setTitle(t("m.all_borders")).setIcon("layout-grid").onClick(() => void this.applyBorders("all")));
    menu.addItem(
      (i) => i.setTitle(t("m.outside_borders_0", t("m.scope_" + scope))).setIcon("square").onClick(() => void this.applyBorders("outside"))
    );
    menu.addItem(
      (i) => i.setTitle(t("m.thick_outside_borders_0", t("m.scope_" + scope))).setIcon("frame").onClick(() => void this.applyBorders("thickoutside"))
    );
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.stacked")).setIsLabel(true));
    const stacked = [
      ["thickbottom", t("m.thick_bottom_border"), "panel-bottom"],
      ["doublebottom", t("m.double_bottom_border"), "equal"],
      ["topbottom", t("m.top_and_bottom_border"), "align-justify"],
      ["topthickbottom", t("m.top_and_thick_bottom_border"), "align-justify"],
      ["topdoublebottom", t("m.top_and_double_bottom_border"), "equal"]
    ];
    for (const [action, title, icon] of stacked) {
      menu.addItem((i) => i.setTitle(title).setIcon(icon).onClick(() => void this.applyBorders(action)));
    }
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.draw_borders")).setIsLabel(true));
    const anchor = this.menuAnchor(evt);
    const pens = [
      ["border", t("m.draw_border"), "pencil"],
      ["grid", t("m.draw_border_grid"), "layout-grid"],
      ["erase", t("m.erase_border"), "eraser"]
    ];
    for (const [tool, title, icon] of pens) {
      menu.addItem(
        (i) => i.setTitle(title).setIcon(icon).setChecked(this.pen?.tool === tool).onClick(() => this.setPen(tool))
      );
    }
    menu.addItem(
      (i) => i.setTitle(t("m.line_color_0", this.settings.penColor)).setIcon("palette").onClick(() => this.showLineColorMenu(evt, anchor))
    );
    menu.addItem(
      (i) => i.setTitle(t("m.line_style_0", this.settings.penStyle)).setIcon("minus").onClick(() => this.showLineStyleMenu(evt, anchor))
    );
    menu.showAtPosition(at ?? anchor);
  }
  async insertRow(where) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planInsertRow(lines, t2, where));
  }
  async deleteRow() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planDeleteRow(lines, t2));
  }
  async duplicateRow() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planDuplicateRow(lines, t2));
  }
  async insertColumn(where) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planInsertColumn(lines, t2, where));
  }
  async deleteColumn() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planDeleteColumn(lines, t2));
  }
  async clearContents(evt) {
    await this.cellAction(evt, (lines, t2, scope) => planClearContents(lines, t2, scope));
  }
  openImportModal() {
    new CsvImportModal(this.app, this).open();
  }
  openRulesModal() {
    new RulesModal(this.app, this).open();
  }
  openFormulaModal() {
    new FormulaModal(this.app, this).open();
  }
  /** Raw content of the targeted cell for the formula bar: the formula if live, else the text. */
  currentCellRaw(target) {
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return null;
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (!ed) return null;
    const lines = ed.getValue().split("\n");
    const located = locateLine(lines, t2);
    if (located == null) return null;
    const r = parseRow(lines[located]);
    if (!r || r.isDelim) return null;
    const col = Math.min(t2.col, r.cellCount - 1);
    const parsed = parseCellContent(r.pieces[col + 1]);
    if (parsed.formula) return parsed.formula;
    if (parsed.calc) {
      let start = located;
      while (start > 0 && parseRow(lines[start - 1])) start--;
      let delim = -1;
      for (let i = start; i < lines.length; i++) {
        const rr = parseRow(lines[i]);
        if (!rr) break;
        if (rr.isDelim) {
          delim = i;
          break;
        }
      }
      const row = delim >= 0 && located > delim ? located - delim + 1 : 1;
      return calcToFormula(parsed.calc, col, row);
    }
    return cellTextParts(parsed.inner).text;
  }
  async commitCellValue(raw, target) {
    const t2 = target ?? this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planSetCellValue(lines, t2, raw));
  }
  /** One-shot conditional coloring; stored live rules are untouched. */
  async applyRule(rule, target) {
    const t2 = target ?? this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planApplyRule(lines, t2, rule));
    if (plan) new Notice2(t("m.rule_matched_0_cell_s_in", plan.matched));
  }
  /** The live rules stored on the targeted column, for the Rules dialog. */
  async currentColumnRules(target) {
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return [];
    const ed = t2.editor ?? this.editorForPath(t2.path);
    let lines;
    if (ed) {
      lines = ed.getValue().split("\n");
    } else {
      const af = this.app.vault.getAbstractFileByPath(t2.path);
      if (!(af instanceof import_obsidian2.TFile)) return [];
      lines = (await this.app.vault.cachedRead(af)).split("\n");
    }
    return columnRulesAt(lines, t2);
  }
  /** Replace the targeted column's live-rule list; an empty list removes them all. */
  async setColumnRules(rules, target) {
    const t2 = target ?? this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planSetColumnRules(lines, t2, rules));
    if (plan) {
      new Notice2(
        plan.active ? t("m.0_live_rule_1_active_on", plan.active, plan.active === 1 ? "" : "s") : t("m.live_rules_removed_colors_already_painted")
      );
    }
  }
  async copyTableCsv() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const ed = t2.editor ?? this.editorForPath(t2.path);
    let lines;
    if (ed) {
      lines = ed.getValue().split("\n");
    } else {
      const af = this.app.vault.getAbstractFileByPath(t2.path);
      if (!(af instanceof import_obsidian2.TFile)) return;
      lines = (await this.app.vault.cachedRead(af)).split("\n");
    }
    const located = locateLine(lines, t2);
    if (located == null) {
      this.cantLocate();
      return;
    }
    const csv = tableToCsv(lines, located);
    if (!csv) {
      new Notice2(t("m.power_tables_no_table_found"));
      return;
    }
    await navigator.clipboard.writeText(csv);
    new Notice2(t("m.table_copied_to_the_clipboard_as"));
  }
  applyAppearance() {
    document.body.toggleClass("ptb-striped", this.settings.stripedRows);
    document.body.toggleClass("ptb-compact", this.settings.compactTables);
    document.body.toggleClass("ptb-cellrefs", this.settings.cellRefs);
    document.body.toggleClass("ptb-headerfill", this.settings.fillHeaders);
    const dark = document.body.hasClass("theme-dark");
    document.body.style.setProperty(
      "--ptb-header-fill",
      dark && this.settings.headerFillDark || this.settings.headerFill
    );
    document.body.toggleClass("ptb-sticky", this.settings.stickyHeaders);
    this.queueScan();
  }
  /** One-click paste: append clipboard rows (Excel/Sheets tabs or CSV) to the targeted table. */
  async pasteFromClipboard() {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) {
      new Notice2(t("m.power_tables_the_clipboard_is_empty"));
      return;
    }
    await this.importCsv(text, "append");
  }
  async insertTotalsRow() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planTotalsRow(lines, t2));
    if (!plan) return;
    new Notice2(
      plan.added ? t("m.totals_row_added_with_0_live", plan.added, plan.added === 1 ? "" : "s") : t("m.power_tables_the_table_already_has")
    );
  }
  async importCsv(text, mode, target) {
    const rows = parseDelimited(text);
    if (!rows.length) {
      new Notice2(t("m.power_tables_nothing_to_import"));
      return;
    }
    const t2 = target ?? this.resolveTarget(true);
    if (t2) {
      const plan = await this.runPlan(t2, (lines) => planImportRows(lines, t2, rows, mode));
      if (plan) new Notice2(t("m.imported_0_row_s", mode === "append" ? rows.length : Math.max(0, rows.length - 1)));
      return;
    }
    const view = this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView);
    if (!view || view.getMode() === "preview") {
      new Notice2(t("m.power_tables_open_a_note_in_2"));
      return;
    }
    const cur = view.editor.getCursor("head");
    view.editor.replaceRange(tableFromRows(rows).join("\n") + "\n", { line: cur.line, ch: 0 });
    new Notice2(t("m.inserted_a_table_with_0_data", Math.max(0, rows.length - 1)));
  }
  async applyColor(patch, scope) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planEdits(lines, t2, patch, scope));
  }
  async sumInto(direction) {
    await this.calcInto({ fn: "sum", dir: direction });
  }
  /** AutoSum a (possibly snapshotted) selection: the result lands in the
   *  selection's empty cell or the one just below. The stats chip captures
   *  the selection before its press can clear it and passes it in here. */
  async insertSelectionCalc(sel, fn) {
    const splan = await this.runPlan(
      { path: sel.path, editor: sel.editor, fromCursor: false },
      (lines) => planSelectionCalc(lines, sel.targets, fn)
    );
    if (!splan) return;
    if (splan.count === -1) {
      new Notice2(t("m.power_tables_include_an_empty_cell"));
    } else if (!splan.count) {
      new Notice2(t("m.power_tables_no_numbers_in_the"));
    } else {
      new Notice2(t("m.0_written_as_the_live_formula", splan.formatted, fn.toUpperCase(), splan.ref));
    }
  }
  /** Excel's Fill Down / Fill Right. A drag selection fills from its leading
   *  edge into the rest; a single targeted cell fills from its neighbour. */
  async fill(dir) {
    const sel = this.widgetSelection();
    const where = sel ? { target: { path: sel.path, editor: sel.editor, fromCursor: false }, targets: sel.targets } : null;
    let plan;
    if (where) {
      plan = await this.runPlan(where.target, (lines) => planFill(lines, where.targets, dir));
    } else {
      const t2 = this.resolveTarget();
      if (!t2) return;
      plan = await this.runPlan(t2, (lines) => planFill(lines, [{ line: t2.line, col: t2.col }], dir));
    }
    if (!plan) {
      new Notice2(
        dir === "down" ? t("m.power_tables_select_the_cells_to") : t("m.power_tables_select_the_cells_to_2")
      );
      return;
    }
    if (!plan.filled) {
      new Notice2(t("m.power_tables_nothing_to_fill_those"));
      return;
    }
    new Notice2(t("m.filled_0_cell_1_2", plan.filled, plan.filled === 1 ? "" : "s", t("m." + dir)));
  }
  /** The cells a copy or a paste acts on: the drag selection if there is one,
   *  otherwise the single targeted cell. */
  clipTargets() {
    const sel = this.widgetSelection();
    if (sel) {
      return { where: { path: sel.path, editor: sel.editor, fromCursor: false }, targets: sel.targets };
    }
    const t2 = this.resolveTarget();
    if (!t2) return null;
    return { where: t2, targets: [{ line: t2.line, col: t2.col }] };
  }
  /**
   * Take the selected block. The rich clip stays here, where formulas and
   * formatting survive; the plain text goes to the system clipboard so the
   * same Ctrl+C also lands in Excel, Sheets or anywhere else.
   */
  async copyCells(cut = false, data) {
    const at = this.clipTargets();
    if (!at) return;
    const ed = at.where.editor ?? this.editorForPath(at.where.path);
    if (!ed) {
      new Notice2(t("m.power_tables_open_the_note_in"));
      return;
    }
    const clip = planCopyCells(ed.getValue().split("\n"), at.targets, { cut, path: at.where.path });
    if (!clip) {
      this.cantLocate();
      return;
    }
    this.clip = clip;
    this.clipText = clipToTsv(clip);
    if (data) data.setData("text/plain", this.clipText);
    else await navigator.clipboard.writeText(this.clipText);
    const n = clip.rows.length * (clip.rows[0]?.length ?? 0);
    new Notice2(
      cut ? t("m.0_cell_1_cut_they_clear", n, n === 1 ? "" : "s") : t("m.0_cell_1_copied", n, n === 1 ? "" : "s")
    );
  }
  /**
   * Put a block back down, with its top-left on the targeted cell.
   *
   * `text` is what the system clipboard holds. When it is what our own copy
   * put there the rich block lands, formulas and formatting included; when it
   * is anything else it came from outside and lands as values, which is the
   * only thing tab-separated text can honestly carry.
   */
  async pasteCells(mode = "all", transpose = false, text) {
    const at = this.clipTargets();
    if (!at) return;
    const incoming = text ?? await navigator.clipboard.readText();
    let clip = this.clip && incoming.trim() === this.clipText.trim() ? this.clip : null;
    if (!clip) {
      const rows = parseDelimited(incoming ?? "");
      clip = rows.length ? clipFromRows(rows) : null;
    }
    if (!clip) {
      new Notice2(t("m.power_tables_nothing_to_paste_copy"));
      return;
    }
    const moving = clip.cut && clip.path === at.where.path;
    const use = moving ? clip : { ...clip, cut: false };
    const plan = await this.runPlan(at.where, (lines) => planPasteCells(lines, at.targets, use, mode, transpose));
    if (!plan) {
      this.cantLocate();
      return;
    }
    if (moving && plan.cleared) this.clip = { ...clip, cut: false };
    const bits2 = [t("m.pasted_0_cell_1", plan.pasted, plan.pasted === 1 ? "" : "s")];
    if (plan.added) bits2.push(t("m.0_row_1_added", plan.added, plan.added === 1 ? "" : "s"));
    if (plan.cleared) bits2.push(t("m.source_cleared"));
    if (clip.cut && !moving) bits2.push(t("m.cut_left_in_place_it_came"));
    if (plan.clamped) bits2.push(t("m.0_past_the_last_column_dropped", plan.clamped));
    new Notice2(bits2.join(", ") + ".");
  }
  /** The clipboard's rich HTML flavor, when it has one. The async clipboard API
   *  is the only way to reach it from a command, there being no paste event here;
   *  it is missing when the source offered only plain text, and blocked outright
   *  in some contexts, so every caller falls back to plain text. */
  async readClipboardHtml() {
    try {
      for (const item of await navigator.clipboard.read()) {
        if (item.types.includes("text/html")) return await (await item.getType("text/html")).text();
      }
    } catch {
    }
    return null;
  }
  /**
   * Paste the clipboard into the targeted cell as one cell, formatting and all,
   * instead of splitting it into rows and columns.
   *
   * The counterpart to the default paste: Ctrl+V takes tab- or newline-separated
   * text as a grid, which is right for a copied spreadsheet block and wrong for a
   * list or a note you want to keep together. This forces the whole payload into
   * the one cell under the target. When the clipboard carries HTML, its bold,
   * italic, code, links and lists are kept as the inline Markdown a cell can
   * render; otherwise the plain text lands with its line breaks preserved.
   */
  async pasteIntoCell() {
    const at = this.clipTargets();
    if (!at) return;
    const html = await this.readClipboardHtml();
    const md = html ? htmlToCellMarkdown(html) : "";
    const incoming = md.trim() ? md : await navigator.clipboard.readText();
    const clip = clipFromText(incoming ?? "");
    if (!clip) {
      new Notice2(t("m.power_tables_nothing_to_paste"));
      return;
    }
    const plan = await this.runPlan(at.where, (lines) => planPasteCells(lines, at.targets, clip, "all", false));
    if (!plan) {
      this.cantLocate();
      return;
    }
    const bits2 = [t("m.pasted_into_0_cell_1", plan.pasted, plan.pasted === 1 ? "" : "s")];
    if (plan.added) bits2.push(t("m.0_row_1_added", plan.added, plan.added === 1 ? "" : "s"));
    if (plan.clamped) bits2.push(t("m.0_past_the_last_column_dropped", plan.clamped));
    new Notice2(bits2.join(", ") + ".");
  }
  /** Excel's Paste Special menu. The cell is threaded through because this
   *  menu is raised from another one, by which point the right-clicked cell is
   *  no longer whatever happens to be focused. */
  /** The five paste modes, for a menu of their own or a flyout inside one. */
  addPasteItems(menu, run) {
    for (const [label, icon, mode, transpose] of PASTE_SPECIAL) {
      menu.addItem(
        (i) => i.setTitle(label).setIcon(icon).onClick(() => run(() => this.pasteCells(mode, transpose)))
      );
    }
  }
  showPasteMenu(evt, cell = null) {
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.paste_special")).setIsLabel(true));
    this.addPasteItems(menu, (fn) => void this.withCell(cell, fn));
    menu.showAtPosition(this.menuAnchor(evt));
  }
  /**
   * Ctrl+C / Ctrl+X over a live multi-cell selection.
   *
   * Only a live selection counts, never the remembered one: the sticky
   * selection exists so a run of toolbar presses keeps meaning the same cells,
   * and reading it here would hijack a copy the user aimed at something else
   * entirely. A focused text field is left alone for the same reason.
   */
  onClipboardCopy(evt, cut) {
    if (evt.target instanceof HTMLInputElement || evt.target instanceof HTMLTextAreaElement) return;
    if (!this.readWidgetSelection()) return;
    evt.preventDefault();
    evt.stopPropagation();
    void this.copyCells(cut, evt.clipboardData);
  }
  /**
   * Ctrl+V into a table.
   *
   * Two things are worth taking over from the editor's own paste, and nothing
   * else is: our own copied block, which would otherwise land as raw markup,
   * and a grid of tab or newline separated text, which would otherwise pile
   * into one cell. A single value pasted into a cell is exactly what Obsidian
   * already does well, so it goes straight through.
   */
  onClipboardPaste(evt) {
    if (evt.target instanceof HTMLInputElement || evt.target instanceof HTMLTextAreaElement) return;
    const text = evt.clipboardData?.getData("text/plain") ?? "";
    if (!text.trim()) return;
    const ours = !!this.clip && text.trim() === this.clipText.trim();
    if (!ours && !/[\t\n]/.test(text.trim())) return;
    const inTable = evt.target instanceof HTMLElement && !!evt.target.closest("table");
    if (!inTable && !this.readWidgetSelection()) return;
    evt.preventDefault();
    evt.stopPropagation();
    void this.pasteCells("all", false, text);
  }
  async calcInto(spec) {
    const sel = this.widgetSelection();
    if (sel) {
      await this.insertSelectionCalc(sel, spec.fn);
      return;
    }
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planToggleCalc(lines, t2, spec));
    if (!plan) return;
    if (plan.toggledOff) {
      new Notice2(t("m.live_calc_removed_the_value_stays"));
      return;
    }
    if (!plan.count) {
      new Notice2(t("m.power_tables_no_numbers_found_in", t("m." + spec.dir)));
      return;
    }
    const label = spec.fn === "avg" ? "average" : spec.fn;
    new Notice2(t("m.live_0_1_2_auto_updates", t("m." + spec.dir), t("m.fn_" + label), plan.formatted));
  }
  async freezeCalc() {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planFreezeCalc(lines, t2));
    if (!plan) return;
    new Notice2(
      plan.toggledOff ? t("m.live_calc_removed_the_value_stays") : t("m.power_tables_that_cell_isn_t")
    );
  }
  async sortTable(dir) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    const plan = await this.runPlan(t2, (lines) => planSort(lines, t2, dir));
    if (!plan) return;
    new Notice2(
      plan.rows ? t("m.sorted_0_row_1_by_that", plan.rows, plan.rows === 1 ? "" : "s", dir === "asc" ? t("m.ascending") : t("m.descending")) : t("m.power_tables_nothing_to_sort_in")
    );
  }
  async moveRow(delta) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planMoveRow(lines, t2, delta));
  }
  async moveColumn(delta) {
    const t2 = this.resolveTarget();
    if (!t2) return;
    await this.runPlan(t2, (lines) => planMoveColumn(lines, t2, delta));
  }
  /**
   * Excel's AutoSum split button: the five functions people actually reach
   * for, then a way out to the rest. Each one routes through calcInto, so a
   * drag selection gets an AutoSum written into its empty cell and a lone
   * cell gets a live column calc, exactly as those buttons already behaved.
   */
  /**
   * Where a toolbar menu should open: pinned under its own button, not at the
   * pointer, so it lines up the same however you happened to click. The rect
   * is read synchronously because a menu callback runs after the event has
   * finished dispatching, by which point currentTarget is null.
   */
  menuAnchor(evt) {
    const el2 = evt.currentTarget instanceof HTMLElement ? evt.currentTarget : null;
    if (!el2) return { x: evt.clientX, y: evt.clientY };
    const r = el2.getBoundingClientRect();
    return { x: r.left, y: r.bottom + 4 };
  }
  /** Apply-to as a menu, for the bar where three buttons is two too many.
   *  The button's own label carries the current scope, so it stays readable
   *  without opening anything: this setting governs nearly every other button
   *  on the bar, and a scope you cannot see is a scope that surprises you. */
  showScopeMenu(evt) {
    const defs = [
      ["cell", t("m.cell")],
      ["row", t("m.row")],
      ["column", t("m.column")]
    ];
    const menu = new import_obsidian2.Menu();
    for (const [scope, label] of defs) {
      menu.addItem(
        (i) => i.setTitle(label).setChecked(this.uiScope === scope).onClick(() => {
          this.uiScope = scope;
          this.updatePanels();
        })
      );
    }
    menu.showAtPosition(this.menuAnchor(evt));
  }
  /** The three column alignments, with the one the column already carries
   *  ticked. Nothing is ticked on a column nobody has aligned: markdown
   *  renders that left, but it is not the same source as left. */
  showAlignMenu(evt) {
    const cur = this.currentColumnAlign();
    const menu = new import_obsidian2.Menu();
    for (const [align, label, icon] of ALIGNMENTS) {
      menu.addItem(
        (i) => i.setTitle(label).setIcon(icon).setChecked(cur === align).onClick(() => void this.alignColumn(align))
      );
    }
    menu.showAtPosition(this.menuAnchor(evt));
  }
  /** The alignment written on the targeted column, for the menu's tick and
   *  the collapsed button's icon. */
  currentColumnAlign(target) {
    const t2 = target ?? this.resolveTarget(true);
    if (!t2) return null;
    const ed = t2.editor ?? this.editorForPath(t2.path);
    if (!ed) return null;
    return columnAlign(ed.getValue().split("\n"), t2);
  }
  /** Structure: the things that change the table's shape. */
  showTableMenu(evt) {
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.table")).setIsLabel(true));
    const items = [
      [t("m.insert_row_below"), "plus", () => void this.insertRow("below")],
      [t("m.insert_column_right"), "plus", () => void this.insertColumn("right")],
      [t("m.totals_row"), "sigma", () => void this.insertTotalsRow()],
      [t("m.sort_a_z"), "arrow-down-az", () => void this.sortTable("asc")],
      [t("m.sort_z_a"), "arrow-down-za", () => void this.sortTable("desc")],
      [t("m.prettify"), "align-justify", () => void this.prettifyTable()],
      [t("m.auto_fit_columns"), "chevrons-right-left", () => void this.autoFitColumnWidths()]
    ];
    for (const [label, icon, run] of items) {
      menu.addItem((i) => i.setTitle(label).setIcon(icon).onClick(run));
    }
    menu.showAtPosition(this.menuAnchor(evt));
  }
  /** Getting values in and out, and taking them back off again. */
  showDataMenu(evt) {
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.data")).setIsLabel(true));
    const items = [
      [t("m.fill_down"), "arrow-down-to-line", () => void this.fill("down")],
      [t("m.fill_right"), "arrow-right-to-line", () => void this.fill("right")],
      [t("m.filter_column"), "list-filter", () => this.openFilterForTarget()],
      [t("m.clear_filters"), "filter-x", () => void this.clearFilters()],
      [t("m.data_validation"), "list-checks", () => this.openListModal()],
      [t("m.summarize"), "table-2", () => this.openSummarizeModal()],
      [t("m.remove_duplicates"), "copy-minus", () => this.openDedupeModal()],
      [t("m.text_to_columns"), "split-square-horizontal", () => this.openSplitModal()],
      [t("m.find_and_replace"), "replace", () => this.openReplaceModal()],
      [t("m.transpose_table"), "flip-horizontal-2", () => void this.transposeTable()],
      [t("m.copy_cells"), "copy", () => void this.copyCells()],
      [t("m.cut_cells"), "scissors", () => void this.copyCells(true)],
      [t("m.paste_cells"), "clipboard-paste", () => void this.pasteCells()],
      [t("m.paste_into_one_cell"), "clipboard-type", () => void this.pasteIntoCell()],
      [t("m.paste_special_2"), "clipboard-list", (e) => this.showPasteMenu(e)],
      [t("m.import"), "upload", () => this.openImportModal()],
      [t("m.paste_rows"), "clipboard", () => void this.pasteFromClipboard()],
      [t("m.copy_as_csv"), "copy", () => void this.copyTableCsv()],
      [t("m.color_rules"), "wand-2", () => this.openRulesModal()]
    ];
    for (const [label, icon, run] of items) {
      menu.addItem((i) => i.setTitle(label).setIcon(icon).onClick((e) => run(e)));
    }
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(t("m.clear_colors_table")).setIcon("eraser").onClick(() => void this.applyColor({ bg: null, fg: null }, "table"))
    );
    menu.addItem(
      (i) => i.setTitle(t("m.clear_values")).setIcon("eraser").onClick((e) => void this.clearContents(e))
    );
    menu.showAtPosition(this.menuAnchor(evt));
  }
  /**
   * Per-table appearance. Checkable items, so the menu reads its own state;
   * a flag set on this table specifically says so, since that is the bit you
   * cannot infer from the checkmark alone.
   */
  async showViewMenu(evt) {
    const at = this.menuAnchor(evt);
    const t2 = this.resolveTarget(true);
    const flags = await this.tableFlags(t2);
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.this_table")).setIsLabel(true));
    this.addViewItems(menu, flags, (fn) => void fn());
    menu.showAtPosition(at);
  }
  /** The six appearance flags, ticked from this table's own overrides where it
   *  has them and from the global setting where it does not. The panel's View
   *  button reads the flags from the file; the right-click flyout, which has to
   *  be built in one synchronous pass, reads them from the open editor. */
  addViewItems(menu, flags, run) {
    const s = this.settings;
    const globals = {
      guides: s.cellRefs,
      striped: s.stripedRows,
      compact: s.compactTables,
      headerfill: s.fillHeaders,
      sticky: s.stickyHeaders,
      filters: s.filterRow
    };
    const defs = [
      ["guides", t("m.reference_guides")],
      ["striped", t("m.striped_rows")],
      ["compact", t("m.compact_rows")],
      ["headerfill", t("m.header_fill")],
      ["sticky", t("m.sticky_header")],
      ["filters", t("e.autofilter")]
    ];
    for (const [f, label] of defs) {
      const set = flags[f] !== void 0;
      menu.addItem(
        (i) => i.setTitle(set ? t("m.0_set_on_this_table", label) : label).setChecked(flags[f] ?? globals[f]).onClick(() => run(() => this.toggleTableFlag(f)))
      );
    }
  }
  showAutoSumMenu(evt, at) {
    const anchor = this.menuAnchor(evt);
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("e.autosum")).setIsLabel(true));
    const items = [
      ["sum", t("m.sum"), "sigma"],
      ["avg", t("m.average"), "divide"],
      ["count", t("m.count_numbers"), "hash"],
      ["max", t("m.max"), "arrow-up"],
      ["min", t("m.min"), "arrow-down"]
    ];
    for (const [fn, label, icon] of items) {
      menu.addItem((i) => i.setTitle(label).setIcon(icon).onClick(() => void this.calcInto({ fn, dir: "column" })));
    }
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(t("m.across_the_row")).setIcon("move-horizontal").onClick(() => this.showCalcMenu(evt, anchor))
    );
    menu.addItem(
      (i) => i.setTitle(t("m.more_functions")).setIcon("function-square").onClick(() => this.openFormulaModal())
    );
    menu.showAtPosition(at ?? this.menuAnchor(evt));
  }
  /**
   * Excel's number-format dropdown, consolidating what were five buttons.
   * Every entry previews against the targeted cell's own value, so you pick
   * by what it will look like rather than by the name of a format. Only what
   * this plugin can actually render is listed: no Fraction or Scientific
   * entries that would sit there doing nothing.
   */
  showNumberFormatMenu(evt, at) {
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.number_format")).setIsLabel(true));
    this.addNumberFormatItems(menu, (fn) => void fn(), this.currentCellRaw() ?? "");
    menu.addSeparator();
    menu.addItem(
      (i) => i.setTitle(t("m.more_number_formats")).setIcon("settings-2").onClick(() => this.openFormatModal())
    );
    menu.showAtPosition(at ?? this.menuAnchor(evt));
  }
  /** The eight presets, previewed against `raw`, for the panel's Format button
   *  or the right-click menu's Format flyout. */
  addNumberFormatItems(menu, run, raw) {
    const n = parseNumeric(raw);
    const sample = n ? n.value : 45;
    const presets = [
      [t("m.general"), "circle-slash", null],
      [t("m.number"), "hash", { ...FMT_DEFAULTS, kind: "number" }],
      [t("m.currency"), "dollar-sign", { ...FMT_DEFAULTS, kind: "currency" }],
      [t("m.accounting"), "landmark", { ...FMT_DEFAULTS, kind: "currency", negative: "paren" }],
      [t("m.short_date"), "calendar", { ...FMT_DEFAULTS, kind: "date", datePattern: "mdy" }],
      [t("m.long_date"), "calendar-days", { ...FMT_DEFAULTS, kind: "date", datePattern: "weekday" }],
      [t("m.time"), "clock", { ...FMT_DEFAULTS, kind: "time", timePattern: "h12s" }],
      [t("m.percentage"), "percent", { ...FMT_DEFAULTS, kind: "percent" }]
    ];
    for (const [label, icon, spec] of presets) {
      let preview = "";
      if (!spec) preview = raw.trim().slice(0, 24);
      else if (spec.kind === "date" || spec.kind === "time") preview = formatPiece(` ${raw.trim()} `, spec)?.trim() ?? "";
      else preview = formatBySpec(sample, spec);
      menu.addItem(
        (i) => i.setTitle(preview ? `${label}    ${preview}` : label).setIcon(icon).onClick(() => run(() => spec ? this.applyFormat(spec, false) : this.formatNumber("auto", null)))
      );
    }
  }
  showCalcMenu(evt, at) {
    const menu = new import_obsidian2.Menu();
    const fns = [
      ["sum", t("m.sum")],
      ["avg", t("m.average")],
      ["min", t("m.min")],
      ["max", t("m.max")],
      ["count", t("m.count")]
    ];
    for (const [fn, label] of fns) {
      menu.addItem((i) => i.setTitle(t("m.label_column", label)).onClick(() => void this.calcInto({ fn, dir: "column" })));
    }
    menu.addSeparator();
    for (const [fn, label] of fns) {
      menu.addItem((i) => i.setTitle(t("m.label_row", label)).onClick(() => void this.calcInto({ fn, dir: "row" })));
    }
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.freeze_value_remove_live_calc")).onClick(() => void this.freezeCalc()));
    menu.showAtPosition(at ?? this.menuAnchor(evt));
  }
  showSortMenu(evt, at) {
    const menu = new import_obsidian2.Menu();
    menu.addItem((i) => i.setTitle(t("m.sort_ascending_small_large_a_z")).onClick(() => void this.sortTable("asc")));
    menu.addItem((i) => i.setTitle(t("m.sort_descending_large_small_z_a")).onClick(() => void this.sortTable("desc")));
    menu.addSeparator();
    menu.addItem((i) => i.setTitle(t("m.move_row_up")).onClick(() => void this.moveRow(-1)));
    menu.addItem((i) => i.setTitle(t("m.move_row_down")).onClick(() => void this.moveRow(1)));
    menu.addItem((i) => i.setTitle(t("m.move_column_left")).onClick(() => void this.moveColumn(-1)));
    menu.addItem((i) => i.setTitle(t("m.move_column_right")).onClick(() => void this.moveColumn(1)));
    menu.showAtPosition(at ?? this.menuAnchor(evt));
  }
  scheduleRecalc(path, delay = 600) {
    const prev = this.recalcTimers.get(path);
    if (prev != null) window.clearTimeout(prev);
    this.recalcTimers.set(
      path,
      window.setTimeout(() => {
        this.recalcTimers.delete(path);
        void this.recalcFile(path);
      }, delay)
    );
  }
  /** Sticky formats first (so totals sum the reformatted values), then calcs. */
  settlePass(lines, skip) {
    const work = lines.slice();
    const sEdits = applyStickyFormats(work, skip);
    for (const e of sEdits) work[e.line] = e.text;
    const refresh = this.clockRefreshOnce;
    this.clockRefreshOnce = false;
    const cEdits = refresh ? withClockRefresh(() => recalcCalcs(work)) : recalcCalcs(work);
    for (const e of cEdits) work[e.line] = e.text;
    const rEdits = applyLiveRules(work);
    for (const e of rEdits) work[e.line] = e.text;
    const changed = new Set([...sEdits, ...cEdits, ...rEdits].map((e) => e.line));
    return [...changed].filter((l) => work[l] !== lines[l]).map((l) => ({ line: l, text: work[l] }));
  }
  /**
   * Recompute every live-sum cell and sticky-formatted row/column in the
   * file. Writes only when something actually changed, so the modify/editor-
   * change events our own write fires settle after one no-op pass instead of
   * looping.
   */
  async recalcFile(path) {
    const af = this.app.vault.getAbstractFileByPath(path);
    if (!(af instanceof import_obsidian2.TFile)) return;
    const marked = (s) => s.includes('data-sum="') || s.includes('data-calc="') || s.includes('data-f="') || s.includes('data-fmt="') || s.includes('data-rule="') || s.includes("|") && s.includes("=");
    const editor = this.editorForPath(path);
    if (editor) {
      const lines = editor.getValue().split("\n");
      if (!lines.some(marked)) return;
      let skip;
      const cur = editor.getCursor("head");
      const row = parseRow(editor.getLine(cur.line));
      if (row && !row.isDelim) skip = { line: cur.line, col: colFromCh(row, cur.ch) };
      const edits = this.settlePass(lines, skip);
      if (!edits.length) return;
      this.holdScroll(
        editor,
        () => editor.transaction({
          changes: edits.map((e) => ({
            from: { line: e.line, ch: 0 },
            to: { line: e.line, ch: lines[e.line].length },
            text: e.text
          }))
        })
      );
    } else {
      const content = await this.app.vault.cachedRead(af);
      if (!marked(content)) return;
      await this.app.vault.process(af, (data) => {
        const lines = data.split("\n");
        const edits = this.settlePass(lines);
        if (!edits.length) return data;
        for (const e of edits) lines[e.line] = e.text;
        return lines.join("\n");
      });
    }
  }
  /** Run a mutation without letting the pane scroll. Editing a focused table
   *  from outside makes Live Preview scroll on its own (removing our cursor
   *  restore wasn't enough), and any position covered by the table widget
   *  resolves to the widget's bottom edge, so tall tables dove to the last
   *  row on every format. Pinning the scroller is cause-agnostic: capture
   *  the offsets, run the edit, and re-assert them now and over the next
   *  two frames to swallow the widget's async scrolls too. */
  holdScroll(editor, fn) {
    const scroller = editor.cm?.scrollDOM;
    const top = scroller?.scrollTop ?? 0;
    const left = scroller?.scrollLeft ?? 0;
    try {
      return fn();
    } finally {
      if (scroller) {
        const restore = () => {
          scroller.scrollTop = top;
          scroller.scrollLeft = left;
        };
        restore();
        window.requestAnimationFrame(() => {
          restore();
          window.requestAnimationFrame(restore);
        });
      }
    }
  }
  async runPlan(t2, make) {
    const af = this.app.vault.getAbstractFileByPath(t2.path);
    if (!(af instanceof import_obsidian2.TFile)) {
      new Notice2(t("m.power_tables_couldn_t_find_file") + t2.path);
      return null;
    }
    if (t2.editor) {
      const editor = t2.editor;
      const lines = editor.getValue().split("\n");
      const plan = make(lines);
      if (!plan) {
        this.cantLocate();
        return null;
      }
      if (plan.edits.some((e) => e.kind === "insert" || e.kind === "delete")) this.dropStickySelection();
      if (plan.edits.length) {
        this.holdScroll(editor, () => {
          editor.transaction({
            changes: plan.edits.map((e) => {
              if (e.kind === "insert") {
                if (e.line >= lines.length) {
                  const last = lines.length - 1;
                  return {
                    from: { line: last, ch: lines[last].length },
                    to: { line: last, ch: lines[last].length },
                    text: "\n" + e.text
                  };
                }
                return { from: { line: e.line, ch: 0 }, to: { line: e.line, ch: 0 }, text: e.text + "\n" };
              }
              if (e.kind === "delete") {
                if (e.line < lines.length - 1) {
                  return { from: { line: e.line, ch: 0 }, to: { line: e.line + 1, ch: 0 }, text: "" };
                }
                const prevLen = e.line > 0 ? lines[e.line - 1].length : 0;
                return {
                  from: { line: Math.max(0, e.line - 1), ch: prevLen },
                  to: { line: e.line, ch: lines[e.line].length },
                  text: ""
                };
              }
              return { from: { line: e.line, ch: 0 }, to: { line: e.line, ch: lines[e.line].length }, text: e.text };
            })
          });
          const cm = editor.cm;
          const lp = cm?.state.field(import_obsidian2.editorLivePreviewField, false) ?? false;
          if (t2.fromCursor && !lp) editor.setCursor({ line: plan.cursorLine, ch: plan.cursorCh });
        });
      }
      this.updatePanels();
      return plan;
    }
    let result = null;
    await this.app.vault.process(af, (data) => {
      const lines = data.split("\n");
      const plan = make(lines);
      if (!plan) return data;
      result = plan;
      const out = lines.slice();
      let off = 0;
      for (const e of [...plan.edits].sort((a, b) => a.line - b.line)) {
        const idx = e.line + off;
        if (e.kind === "insert") {
          out.splice(Math.max(0, Math.min(idx, out.length)), 0, e.text);
          off++;
        } else if (e.kind === "delete") {
          if (idx >= 0 && idx < out.length) {
            out.splice(idx, 1);
            off--;
          }
        } else if (idx >= 0 && idx < out.length) {
          out[idx] = e.text;
        }
      }
      return out.join("\n");
    });
    if (!result) this.cantLocate();
    this.updatePanels();
    return result;
  }
  cantLocate() {
    new Notice2(t("m.power_tables_couldn_t_locate_that"));
  }
  /* ---------------- toolbar ---------------- */
  toggleToolbar() {
    if (this.toolbar) this.closeToolbar();
    else this.openToolbar();
  }
  /** Open whichever surface the user chose in settings; the other one closes. */
  async openPanel() {
    if (this.settings.panelMode === "floating") this.openToolbar();
    else await this.activateSidebar();
  }
  openToolbar() {
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_PT);
    if (!this.toolbar) this.toolbar = new ColorToolbar(this);
  }
  closeToolbar() {
    this.toolbar?.destroy();
    this.toolbar = null;
    this.setOutline(null);
    this.clickTarget = null;
  }
  palette() {
    if (document.body.hasClass("theme-dark")) {
      const d = this.parsePalette(this.settings.paletteDark);
      if (d.length) return d;
    }
    const v = this.parsePalette(this.settings.palette);
    return v.length ? v : this.parsePalette(DEFAULT_SETTINGS.palette);
  }
  parsePalette(s) {
    return s.split(",").map((c) => sanitizeColor(c)).filter(Boolean).slice(0, 32);
  }
  registerPanel(p) {
    this.panels.add(p);
  }
  unregisterPanel(p) {
    this.panels.delete(p);
  }
  /** True when the docked bar is the home for per-cell formatting. On a phone
   *  two extra rows cost more than they give, so the panel keeps everything. */
  barEnabled() {
    return this.settings.tableBar && !import_obsidian2.Platform.isMobile;
  }
  /**
   * The layout a freshly built sidebar or floating panel should use.
   *
   * Always the complete one. The docked bar is the default surface and the
   * panel no longer opens itself, so anyone who goes and opens it deliberately
   * wants the tools, not a stub explaining that they moved.
   */
  panelLayout() {
    return "full";
  }
  /** Dock the bar in the active view while the target is inside a table, drop
   *  it the moment it is not, and never leave one behind in a closed view. */
  syncTableBar(inTable) {
    const view = this.barEnabled() ? this.app.workspace.getActiveViewOfType(import_obsidian2.MarkdownView) : null;
    for (const [v, bar] of [...this.tableBars]) {
      if (v === view && v.containerEl.isConnected) continue;
      bar.destroy();
      this.tableBars.delete(v);
    }
    if (!view) return;
    const have = this.tableBars.get(view);
    if (inTable && !have) this.tableBars.set(view, new TableBar(this, view));
    else if (!inTable && have) {
      have.destroy();
      this.tableBars.delete(view);
    }
  }
  /** A primed painter pays out on the next cell the target moves to. In "once"
   *  it then disarms, like Excel's single-click painter; in "locked" it stays
   *  loaded and the next cell gets it too. */
  paintIfArmed() {
    const patch = this.painter;
    if (!patch || this.painting) return;
    const t2 = this.resolveTarget(true);
    if (!t2 || t2.line === this.painterFrom?.line && t2.col === this.painterFrom?.col) return;
    if (this.painterMode === "once") {
      this.painter = null;
      this.painterMode = "off";
      this.painterFrom = null;
      this.syncPainterChrome();
    } else {
      this.painterFrom = { line: t2.line, col: t2.col };
    }
    this.painting = true;
    try {
      this.applyFromUI(patch, null);
    } finally {
      this.painting = false;
    }
  }
  updatePanels() {
    this.paintIfArmed();
    this.renderFillHandle();
    this.syncTableBar(this.maybeAutoReveal());
    for (const p of [...this.panels]) p.refresh();
    this.fmtModal?.refreshScope();
    this.updateStatsChip();
  }
  /** Full panel re-render (not just a refresh), swatch grids re-read the palette. */
  rebuildPanels() {
    for (const p of [...this.panels]) p.rebuild();
  }
  /** Tear the surfaces down and let them come back in the current shape. Used
   *  when the bar is switched on or off, which moves whole sections between
   *  the bar and the panel and so cannot be handled by a refresh. */
  refreshSurfaces() {
    for (const [v, bar] of [...this.tableBars]) {
      bar.destroy();
      this.tableBars.delete(v);
    }
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_PT)) {
      const view = leaf.view;
      view.rebuildUI();
    }
    if (this.toolbar) {
      this.closeToolbar();
      this.openToolbar();
    }
    this.updatePanels();
  }
  /** Excel-style status readout for a drag selection: Sum, Avg, Count, and a one-click insert. */
  /**
   * The bar that appears while cells are selected. It carries the readout when
   * the selection is numeric, and the actions that belong to a selection
   * either way, because selecting a column and reaching for align is the
   * moment the sidebar is furthest from your hand.
   */
  updateStatsChip() {
    const sel = this.widgetSelection();
    if (!sel) {
      this.statsSel = null;
      this.statsEl?.detach();
      return;
    }
    const stats = selectionStats(sel.editor.getValue().split("\n"), sel.targets);
    this.statsSel = sel;
    if (!this.statsEl) {
      this.statsEl = createDiv({ cls: "ptb-stats" });
      this.statsText = this.statsEl.createSpan({ cls: "ptb-stats-text" });
      const press = (el2, run) => {
        el2.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const s = this.statsSel;
          if (s) run(s);
        });
        el2.addEventListener("click", (e) => e.preventDefault());
      };
      const acts = this.statsEl.createDiv({ cls: "ptb-stats-acts" });
      for (const [align, icon, tip] of [
        ["left", "align-left", t("m.align_column_left")],
        ["center", "align-center", t("m.align_column_center")],
        ["right", "align-right", t("m.align_column_right")]
      ]) {
        const b = acts.createEl("button", { cls: "ptb-stats-icon", attr: { "aria-label": tip, title: tip } });
        (0, import_obsidian2.setIcon)(b, icon);
        press(b, (s) => void this.alignColumn(align, s));
      }
      this.statsSum = this.statsEl.createEl("button", { cls: "ptb-stats-btn", text: t("m.sigma_insert") });
      press(this.statsSum, (s) => void this.insertSelectionCalc(s, "sum"));
      this.register(() => this.statsEl?.remove());
    }
    const full = stats ? selectionStatsFull(sel.editor.getValue().split("\n"), sel.targets) : null;
    const fmtN = (v) => v == null ? "-" : formatFormulaResult(v);
    this.statsText.setText(
      stats && full ? t("m.sum_0_avg_1_count_2", stats.sum, stats.avg, stats.count) + "   \xB7   " + t("m.stats_extra", fmtN(full.min), fmtN(full.max), full.numeric, full.cells) : ""
    );
    this.statsText.toggle(!!stats);
    this.statsSum.toggle(!!stats);
    if (!this.statsEl.isConnected) document.body.appendChild(this.statsEl);
  }
  async activateSidebar() {
    this.closeToolbar();
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE_PT);
    if (existing.length) {
      void this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getRightLeaf(false);
    if (!leaf) return;
    await leaf.setViewState({ type: VIEW_TYPE_PT, active: false });
    void this.app.workspace.revealLeaf(leaf);
  }
  /** First time the user edits inside a table this session, reveal the chosen panel. */
  /**
   * Surface the panel when work moves into a table, in whichever form the
   * setting asks for. Runs from updatePanels, so it catches every way into a
   * table: typing, arrow keys, clicking a cell, finishing a drag selection.
   *
   * The latch re-arms only when the target leaves the table. That keeps a
   * panel you closed on purpose closed while you carry on in the same table,
   * without stranding you toolbar-less in the next one.
   */
  maybeAutoReveal() {
    const t0 = this.resolveTarget(true);
    const onRow0 = !!t0 && !!parseRow((t0.editor ?? this.editorForPath(t0.path))?.getLine(t0.line) ?? "");
    const inTable0 = onRow0 || !!this.widgetSelection();
    if (!this.settings.autoOpenSidebar || this.barEnabled()) {
      if (!inTable0) this.autoRevealed = false;
      return inTable0;
    }
    const inTable = inTable0;
    if (!inTable) {
      this.autoRevealed = false;
      return false;
    }
    if (this.autoRevealed) return true;
    this.autoRevealed = true;
    if (this.panels.size || this.toolbar) return true;
    if (this.settings.panelMode === "floating") this.openToolbar();
    else void this.openPanel();
    return true;
  }
  async loadSettings() {
    const saved = await this.loadData();
    this.adoptSettings(Object.assign({}, DEFAULT_SETTINGS, saved ?? {}));
    this.baseline = structuredClone(this.settings);
  }
  /**
   * Take on new settings CONTENTS without swapping the object.
   *
   * Settings tabs and modals capture this object once (`const s =
   * plugin.settings`, then `s.key = v`), so replacing it strands every one of
   * those writes on an orphan and the setting silently stops sticking. Every
   * assignment to this.settings goes through here for that reason.
   */
  adoptSettings(next) {
    if (this.settings) Object.assign(this.settings, next);
    else this.settings = { ...next };
  }
  /**
   * The one write path, and it merges rather than overwrites.
   *
   * data.json is synced, so this file belongs to every device at once. Writing
   * memory wholesale reverts whatever another device changed since this one last
   * read the file, and a setting nothing rewrites afterwards never comes back.
   * Re-read, and carry only what WE changed.
   */
  async saveSettings() {
    const disk = await this.loadData();
    this.adoptSettings(mergeForSave(this.settings, this.baseline, disk));
    await this.saveData(this.settings);
    this.baseline = structuredClone(this.settings);
  }
  /** Obsidian calls this when Sync lands another device's write. Adopting it
   *  keeps this device from holding a stale snapshot it would later write back. */
  async onExternalSettingsChange() {
    await this.loadSettings();
  }
};
var TableBar = class {
  constructor(plugin, view) {
    this.el = createDiv({ cls: "ptb-tablebar" });
    const content = view.containerEl.querySelector(":scope > .view-content");
    if (content) view.containerEl.insertBefore(this.el, content);
    else view.containerEl.prepend(this.el);
    this.ui = new PanelUI(plugin, this.el, "bar");
  }
  refresh() {
    this.ui.refresh();
  }
  destroy() {
    this.ui.destroy();
    this.el.remove();
  }
};
var PanelUI = class {
  /**
   * Where this instance is rendering. "bar" is the strip docked over the
   * table: formatting and the formula row inline, everything else behind the
   * AutoSum, Format, Table, Data and View menus. "full" is the standalone
   * panel, which lays the same tools out as sections for the cases with no
   * bar to carry them: phones, and anyone who turns it off.
   */
  constructor(plugin, root, layout = "full") {
    this.plugin = plugin;
    this.root = root;
    this.layout = layout;
    /** Cell whose content the formula bar is showing; commits go here, not to
     *  wherever the cursor drifted while the user was typing in the bar. */
    this.fxTarget = null;
    this.fxLoaded = "";
    this.acItems = [];
    this.acIndex = 0;
    /** The table the formula bar was loaded from, captured while the editor
     *  still had the cell, so point mode can refuse clicks in other tables. */
    this.fxTableEl = null;
    this.onPointDown = (evt) => {
      if (!(evt.target instanceof Element)) return;
      if (evt.target.closest(".ptb-panel") || evt.target.closest(".ptb-toolbar")) return;
      const cell = evt.target.closest("td, th");
      if (!cell || !this.fxTarget || !this.pointReady()) return;
      const ref = this.plugin.refFromDomCell(cell, this.fxTarget, this.fxTableEl);
      if (!ref) return;
      evt.preventDefault();
      evt.stopPropagation();
      const v = this.formulaInput.value;
      const from = this.formulaInput.selectionStart ?? v.length;
      const to = this.formulaInput.selectionEnd ?? from;
      this.formulaInput.value = v.slice(0, from) + ref + v.slice(to);
      const caret = from + ref.length;
      this.formulaInput.setSelectionRange(caret, caret);
      this.formulaInput.focus();
      this.markPointMode();
      this.refHighlight();
    };
    this.scopeBtns = [];
    this.tflagBtns = [];
    this.pickerOpen = false;
    this.popClose = null;
    this.scopeLabel = null;
    this.alignBtn = null;
    this.alignIcon = null;
    /** Where the bar wants the colors button, reserved mid-row while the icons
     *  are laid out and filled in later by buildColorsAndNumbers. */
    this.colorSlot = null;
    this.mode = plugin.settings.lastMode;
    this.build();
    plugin.registerPanel(this);
  }
  pointReady() {
    return refInsertAllowed(this.formulaInput.value, this.formulaInput.selectionStart ?? this.formulaInput.value.length);
  }
  markPointMode() {
    this.formulaInput.toggleClass("is-pointing", this.pointReady());
  }
  acClose() {
    this.acItems = [];
    this.acRender();
  }
  acUpdate() {
    const v = this.formulaInput.value;
    this.acItems = completionsAt(v, this.formulaInput.selectionStart ?? v.length);
    this.acIndex = 0;
    this.acRender();
    this.argHintUpdate();
    this.refHighlight();
  }
  /** Enhanced: outline each cell or range the formula reads, one colour per
   *  reference, the way Excel does while a formula is being edited. */
  refHighlight(clear = false) {
    const tbl = this.fxTableEl;
    document.body.querySelectorAll(".pte-refhl").forEach((el2) => {
      el2.removeClass("pte-refhl");
      el2.style.removeProperty("--pte-ref-color");
    });
    if (clear || !tbl || !tbl.isConnected) return;
    const boxes = formulaRefBoxes(this.formulaInput.value);
    if (!boxes.length) return;
    const colors = ["#2f6fdf", "#d9480f", "#2b8a3e", "#ae3ec9", "#c92a2a", "#0c8599"];
    const rows = Array.from(tbl.querySelectorAll("tr"));
    boxes.slice(0, 24).forEach((b, k) => {
      for (let r = b.r1; r <= Math.min(b.r2, rows.length - 1); r++) {
        const cells = Array.from(rows[r].children);
        for (let c = b.c1; c <= Math.min(b.c2, cells.length - 1); c++) {
          if (cells[c].hasClass("pte-refhl")) continue;
          cells[c].addClass("pte-refhl");
          cells[c].style.setProperty("--pte-ref-color", colors[k % colors.length]);
        }
      }
    });
  }
  /** Excel's argument tooltip: the signature of the call the caret is in,
   *  the current argument in bold, and what the function does. */
  argHintUpdate() {
    const el2 = this.argHintEl;
    if (!el2) return;
    el2.empty();
    const v = this.formulaInput.value;
    const call = v.startsWith("=") && !this.acItems.length ? activeCall(v, this.formulaInput.selectionStart ?? v.length) : null;
    const parts = call ? signatureParts(call.name, call.arg) : null;
    el2.toggleClass("is-open", !!parts);
    if (!parts || !call) return;
    const sig = el2.createDiv({ cls: "pte-fx-sig" });
    sig.appendText(parts.head + "(");
    parts.args.forEach((a, i) => {
      if (i) sig.appendText(", ");
      if (a.active) sig.createEl("strong", { text: a.text });
      else sig.appendText(a.text);
    });
    sig.appendText(")");
    const d = fnDescription(call.name);
    if (d) el2.createDiv({ cls: "pte-fx-desc", text: d });
  }
  acRender() {
    this.acEl.empty();
    this.acEl.toggleClass("is-open", this.acItems.length > 0);
    this.acItems.forEach((name, k) => {
      const item = this.acEl.createDiv({ cls: "ptb-fx-ac-item", text: name });
      const desc = fnDescription(name);
      if (desc) item.createSpan({ cls: "pte-fx-ac-desc", text: desc });
      if (FN_SIGNATURES[name]) item.setAttribute("title", FN_SIGNATURES[name]);
      item.toggleClass("is-active", k === this.acIndex);
      item.addEventListener("mousedown", (e) => {
        e.preventDefault();
        this.acAccept(k);
      });
    });
  }
  acAccept(k) {
    const name = this.acItems[k];
    if (!name) return;
    const v = this.formulaInput.value;
    const next = applyCompletion(v, this.formulaInput.selectionStart ?? v.length, name);
    this.formulaInput.value = next.text;
    this.formulaInput.setSelectionRange(next.caret, next.caret);
    this.acClose();
    this.formulaInput.focus();
    this.markPointMode();
  }
  destroy() {
    this.plugin.unregisterPanel(this);
    if (this.popClose) document.removeEventListener("click", this.popClose, true);
    this.popClose = null;
    this.root.empty();
  }
  guard(b) {
    b.addEventListener("mousedown", (e) => e.preventDefault());
  }
  /** Re-render from scratch, used when a theme flip swaps the active palette. */
  rebuild() {
    this.build();
  }
  build() {
    const root = this.root;
    root.empty();
    root.removeClass("ptb-panel");
    root.removeClass("ptb-bar");
    root.addClass(this.layout === "bar" ? "ptb-bar" : "ptb-panel");
    const perTable = this.layout !== "bar";
    if (perTable) this.buildHead(root);
    this.buildFormatting(root);
    if (perTable) this.buildPerTable(root);
    this.refresh();
  }
  /** Title, ref chip, settings gear: panel chrome, not toolbar chrome. */
  buildHead(root) {
    const head = root.createDiv({ cls: "ptb-panelhead" });
    head.createSpan({ cls: "ptb-paneltitle", text: t("m.power_tables") });
    this.refEl = head.createSpan({ cls: "ptb-refchip" });
    this.refEl.hide();
    const gear = head.createSpan({ cls: "ptb-gear", attr: { "aria-label": t("m.power_tables_settings") } });
    (0, import_obsidian2.setIcon)(gear, "settings");
    gear.addEventListener("click", () => {
      const s = this.plugin.app.setting;
      s?.open();
      s?.openTabById("powertables");
    });
    this.summaryEl = root.createDiv({ cls: "ptb-summary", text: t("m.click_a_table_cell_to_begin") });
  }
  /** Everything that acts on the targeted cell, row, or column. Lives in the
   *  docked bar when there is one, in the panel when there is not. */
  buildFormatting(root) {
    const fx = root.createDiv({ cls: "ptb-fx" });
    if (this.layout === "bar") {
      this.refEl = fx.createSpan({ cls: "ptb-refchip" });
      this.refEl.hide();
    }
    fx.createSpan({ cls: "ptb-fx-icon", text: "\u0192x" });
    this.formulaInput = fx.createEl("input", {
      cls: "ptb-fx-input",
      attr: { type: "text", placeholder: t("m.value_or_sum_b2_b4"), spellcheck: "false" }
    });
    this.acEl = fx.createDiv({ cls: "ptb-fx-ac" });
    this.argHintEl = fx.createDiv({ cls: "pte-fx-hint" });
    if (this.layout === "bar") this.summaryEl = fx.createDiv({ cls: "ptb-summary ptb-barsummary" });
    this.formulaInput.addEventListener("keydown", (e) => {
      if (this.acItems.length) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const step = e.key === "ArrowDown" ? 1 : -1;
          this.acIndex = (this.acIndex + step + this.acItems.length) % this.acItems.length;
          this.acRender();
          return;
        }
        if (e.key === "Tab" || e.key === "Enter") {
          e.preventDefault();
          this.acAccept(this.acIndex);
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          this.acClose();
          return;
        }
      }
      if (e.key === "Enter") {
        e.preventDefault();
        this.commitFx();
        this.formulaInput.blur();
      } else if (e.key === "Escape") {
        e.preventDefault();
        this.formulaInput.value = this.fxLoaded;
        this.formulaInput.blur();
      }
    });
    this.formulaInput.addEventListener("input", () => {
      this.acUpdate();
      this.markPointMode();
    });
    this.formulaInput.addEventListener("keyup", () => this.argHintUpdate());
    this.formulaInput.addEventListener("click", () => this.argHintUpdate());
    this.formulaInput.addEventListener("focus", () => {
      document.addEventListener("mousedown", this.onPointDown, true);
      this.markPointMode();
      this.refHighlight();
    });
    this.formulaInput.addEventListener("blur", () => {
      document.removeEventListener("mousedown", this.onPointDown, true);
      this.acClose();
      this.argHintEl?.removeClass("is-open");
      this.refHighlight(true);
      this.formulaInput.removeClass("is-pointing");
      this.commitFx();
    });
    if (this.layout !== "bar") root.createDiv({ cls: "ptb-label", text: t("m.text") });
    const trow = root.createDiv({ cls: "ptb-iconrow" });
    if (this.layout === "bar") {
      this.iconBtn(trow, "undo-2", t("m.undo"), () => this.plugin.editorUndo(false));
      this.iconBtn(trow, "redo-2", t("m.redo"), () => this.plugin.editorUndo(true));
      trow.createDiv({ cls: "ptb-vsep" });
      const scope = this.dropBtn(
        trow,
        null,
        t("m.cell"),
        t("m.what_the_buttons_after_this_act"),
        (e) => this.plugin.showScopeMenu(e)
      );
      this.scopeLabel = scope.querySelector(".ptb-droplabel");
      trow.createDiv({ cls: "ptb-vsep" });
    }
    this.iconBtn(trow, "bold", t("m.bold_shift_row_ctrl_column"), (e) => void this.plugin.styleText("bold", e));
    this.iconBtn(trow, "italic", t("m.italic_shift_row_ctrl_column"), (e) => void this.plugin.styleText("italic", e));
    this.iconBtn(
      trow,
      "strikethrough",
      t("m.strikethrough_shift_row_ctrl_column"),
      (e) => void this.plugin.styleText("strike", e)
    );
    trow.createDiv({ cls: "ptb-vsep" });
    this.alignBtn = this.dropBtn(trow, "align-left", null, t("m.column_alignment"), (e) => this.plugin.showAlignMenu(e));
    this.alignIcon = this.alignBtn.querySelector(".ptb-btnic");
    trow.createDiv({ cls: "ptb-vsep" });
    this.iconBtn(trow, "layout-grid", t("m.borders_follows_apply_to"), (e) => this.plugin.showBordersMenu(e));
    this.iconBtn(
      trow,
      "check-square",
      t("m.checkbox_adds_removes_on_the_cell"),
      (e) => void this.plugin.toggleCheckbox(e)
    );
    if (this.layout === "bar") {
      trow.createDiv({ cls: "ptb-vsep" });
      this.iconBtn(
        trow,
        "highlighter",
        t("m.highlight_with_the_last_highlight_color"),
        (e) => void this.plugin.applyLastColor("hl", e)
      );
      this.colorSlot = trow.createDiv({ cls: "ptb-colorwrap" });
      this.iconBtn(
        trow,
        "paintbrush",
        t("m.format_painter_copies_colors_highlight_borders"),
        () => this.plugin.togglePainter()
      ).addClass("ptb-paintbtn");
      this.iconBtn(
        trow,
        "link",
        t("m.wrap_the_cell_s_text_in"),
        () => void this.plugin.linkCell()
      );
    }
    this.scopeBtns = [];
    if (this.layout === "bar") return this.buildColorsAndNumbers(root);
    root.createDiv({ cls: "ptb-label", text: t("m.apply_to") });
    const scopes = root.createDiv({ cls: "ptb-modes" });
    const scopeDefs = [
      ["cell", t("m.cell"), t("m.act_on_just_the_targeted_cell")],
      ["row", t("m.row"), t("m.colors_text_styles_number_formats_and")],
      ["column", t("m.column"), t("m.colors_text_styles_number_formats_and_2")]
    ];
    for (const [scope, lbl, tip] of scopeDefs) {
      const b = scopes.createEl("button", { cls: "ptb-mode", text: lbl, attr: { title: tip } });
      this.guard(b);
      b.addEventListener("click", () => {
        this.plugin.uiScope = scope;
        this.plugin.updatePanels();
      });
      this.scopeBtns.push([scope, b]);
    }
    this.buildColorsAndNumbers(root);
  }
  /** Colors and the number tools, shared by both arrangements. */
  buildColorsAndNumbers(root) {
    let colorHost = root;
    if (this.layout === "bar") {
      const wrap = this.colorSlot ?? root.createDiv({ cls: "ptb-colorwrap" });
      const trigger = wrap.createEl("button", { cls: "ptb-iconbtn", attr: { title: t("m.colors"), "aria-label": t("m.colors") } });
      (0, import_obsidian2.setIcon)(trigger, "palette");
      this.guard(trigger);
      const pop = wrap.createDiv({ cls: "ptb-colorpop" });
      trigger.addEventListener("click", () => pop.toggleClass("is-open", !pop.hasClass("is-open")));
      this.popClose = (e) => {
        if (!(e.target instanceof Node) || !wrap.contains(e.target)) pop.removeClass("is-open");
      };
      document.addEventListener("click", this.popClose, true);
      colorHost = pop;
    } else {
      root.createDiv({ cls: "ptb-label", text: t("m.colors") });
    }
    const modes = colorHost.createDiv({ cls: "ptb-modes" });
    this.fillBtn = this.modeButton(modes, t("m.fill"), "fill");
    this.textBtn = this.modeButton(modes, t("m.text"), "text");
    this.hlBtn = this.modeButton(modes, t("m.highlight"), "hl");
    const grid = colorHost.createDiv({ cls: "ptb-grid" });
    for (const c of this.plugin.palette()) this.swatch(grid, c);
    const items = colorHost.createDiv({ cls: "ptb-items" });
    const none = items.createEl("button", { cls: "ptb-item" });
    none.createSpan({ cls: "ptb-noicon" });
    none.createSpan({ text: t("m.no_color") });
    this.guard(none);
    none.addEventListener("click", (e) => this.applyPick(null, e));
    const more = items.createEl("button", { cls: "ptb-item" });
    const moreIcon = more.createSpan({ cls: "ptb-item-icon" });
    (0, import_obsidian2.setIcon)(moreIcon, "palette");
    this.moreLabel = more.createSpan({ text: t("m.more_colors") });
    this.guard(more);
    more.addEventListener("click", () => this.toggleCustomPicker());
    this.customInput = this.makeCustomInput(colorHost);
    if (this.layout !== "bar") root.createDiv({ cls: "ptb-label", text: t("m.numbers") });
    const nrow = root.createDiv({ cls: "ptb-iconrow" });
    this.dropBtn(
      nrow,
      "sigma",
      t("e.autosum"),
      t("m.sum_the_selection_or_the_column"),
      (e) => this.plugin.showAutoSumMenu(e)
    );
    this.dropBtn(
      nrow,
      "hash",
      t("m.format"),
      t("m.number_currency_accounting_date_time_and"),
      (e) => this.plugin.showNumberFormatMenu(e)
    );
    if (this.layout === "bar") {
      nrow.createDiv({ cls: "ptb-vsep" });
      this.dropBtn(
        nrow,
        "table",
        t("m.table"),
        t("m.rows_columns_totals_sorting_and_tidying"),
        (e) => this.plugin.showTableMenu(e)
      );
      this.dropBtn(
        nrow,
        "database",
        t("m.data"),
        t("m.fill_import_paste_csv_color_rules"),
        (e) => this.plugin.showDataMenu(e)
      );
      this.dropBtn(
        nrow,
        "eye",
        t("m.view"),
        t("m.how_this_table_looks_guides_stripes"),
        (e) => void this.plugin.showViewMenu(e)
      );
    }
  }
  /** Set once for a table rather than once per cell: the data operations and
   *  the per-table appearance flags. These stay in the panel. */
  buildPerTable(root) {
    root.createDiv({ cls: "ptb-label", text: t("m.data") });
    const dgrid = root.createDiv({ cls: "ptb-datagrid" });
    this.dataBtn(dgrid, t("m.sort_a_z"), t("m.sort_rows_by_the_targeted_column"), () => void this.plugin.sortTable("asc"));
    this.dataBtn(
      dgrid,
      t("m.sort_z_a"),
      t("m.sort_rows_by_the_targeted_column_2"),
      () => void this.plugin.sortTable("desc")
    );
    this.dataBtn(
      dgrid,
      t("e.fill_down_short"),
      t("m.copy_the_top_of_the_selection"),
      () => void this.plugin.fill("down")
    );
    this.dataBtn(
      dgrid,
      t("m.fill_2"),
      t("m.copy_the_left_of_the_selection"),
      () => void this.plugin.fill("right")
    );
    this.dataBtn(
      dgrid,
      t("m.copy"),
      t("m.copy_the_selected_cells_formulas_and"),
      () => void this.plugin.copyCells()
    );
    this.dataBtn(
      dgrid,
      t("m.cut"),
      t("m.cut_the_selected_cells_they_clear"),
      () => void this.plugin.copyCells(true)
    );
    this.dataBtn(
      dgrid,
      t("m.paste"),
      t("m.put_the_copied_block_down_with"),
      () => void this.plugin.pasteCells()
    );
    this.dataBtn(
      dgrid,
      t("m.paste_2"),
      t("m.paste_special_values_formulas_formats_or"),
      (e) => this.plugin.showPasteMenu(e)
    );
    this.dataBtn(
      dgrid,
      t("m.paste_1_cell"),
      t("m.paste_the_clipboard_into_the_targeted"),
      () => void this.plugin.pasteIntoCell()
    );
    this.dataBtn(dgrid, t("e.add_row"), t("m.insert_row_below"), () => void this.plugin.insertRow("below"));
    this.dataBtn(dgrid, t("e.add_column"), t("m.insert_column_right"), () => void this.plugin.insertColumn("right"));
    this.dataBtn(dgrid, t("m.import"), t("m.paste_csv_or_excel_data_into"), () => this.plugin.openImportModal());
    this.dataBtn(
      dgrid,
      t("m.append_rows"),
      t("m.add_the_clipboard_s_rows_to"),
      () => void this.plugin.pasteFromClipboard()
    );
    this.dataBtn(
      dgrid,
      t("m.totals_row"),
      t("m.append_a_total_row_with_a"),
      () => void this.plugin.insertTotalsRow()
    );
    this.dataBtn(dgrid, t("m.copy_csv"), t("m.copy_the_table_to_the_clipboard"), () => void this.plugin.copyTableCsv());
    this.dataBtn(dgrid, t("m.rules"), t("m.conditional_color_rule_for_the_targeted"), () => this.plugin.openRulesModal());
    this.dataBtn(dgrid, t("m.dedupe"), t("m.remove_rows_that_repeat_an_earlier"), () => this.plugin.openDedupeModal());
    this.dataBtn(dgrid, t("m.replace"), t("m.find_and_replace_text_throughout_this"), () => this.plugin.openReplaceModal());
    this.dataBtn(
      dgrid,
      t("m.summarize"),
      t("m.group_the_rows_by_one_column"),
      () => this.plugin.openSummarizeModal()
    );
    this.dataBtn(
      dgrid,
      t("m.list"),
      t("m.data_validation_the_values_this_column"),
      () => this.plugin.openListModal()
    );
    this.dataBtn(
      dgrid,
      t("m.prettify"),
      t("m.re_pad_the_raw_markdown_so"),
      () => void this.plugin.prettifyTable()
    );
    this.dataBtn(
      dgrid,
      t("e.auto_fit"),
      t("m.size_every_column_to_its_widest"),
      () => void this.plugin.autoFitColumnWidths()
    );
    this.dataBtn(
      dgrid,
      t("m.clear_colors"),
      t("m.remove_all_colors_from_the_table"),
      () => void this.plugin.applyColor({ bg: null, fg: null }, "table")
    );
    this.dataBtn(
      dgrid,
      t("m.clear_values"),
      t("m.clear_cell_contents_shift_row_ctrl"),
      (e) => void this.plugin.clearContents(e)
    );
    root.createDiv({ cls: "ptb-label", text: t("m.this_table") });
    const trow2 = root.createDiv({ cls: "ptb-tflagrow" });
    this.tflagBtns = [];
    const tflag = (f, lbl, tip) => {
      const b = trow2.createEl("button", { cls: "ptb-iconbtn ptb-tflag", text: lbl, attr: { title: tip } });
      this.guard(b);
      b.addEventListener("click", () => void this.plugin.toggleTableFlag(f));
      this.tflagBtns.push([f, b]);
    };
    tflag("guides", t("m.guides"), t("m.column_letters_and_row_numbers_on"));
    tflag("striped", t("m.striped"), t("m.tint_alternating_rows_on_this_table"));
    tflag("compact", t("m.compact"), t("m.reduce_cell_padding_on_this_table"));
    tflag("headerfill", t("m.header"), t("m.fill_this_table_s_header_row"));
    tflag("sticky", t("m.sticky"), t("m.keep_this_table_s_header_row"));
    tflag("filters", t("m.filter"), t("m.filter_buttons_on_this_table_s"));
    root.createDiv({
      cls: "ptb-hint",
      text: t("m.apply_to_sets_the_scope_for")
    });
  }
  /** A labelled button with a chevron: opens a menu rather than acting. */
  /** Icon and label are both optional: on a narrow window every control that
   *  can say what it is with one of the two should only spend one. */
  dropBtn(parent, icon, label, tip, fn) {
    const b = parent.createEl("button", { cls: "ptb-iconbtn ptb-dropbtn", attr: { "aria-label": tip, title: tip } });
    if (icon) (0, import_obsidian2.setIcon)(b.createSpan({ cls: "ptb-btnic" }), icon);
    if (label !== null) b.createSpan({ cls: "ptb-droplabel", text: label });
    else b.addClass("ptb-dropicon");
    const caret = b.createSpan({ cls: "ptb-dropcaret" });
    (0, import_obsidian2.setIcon)(caret, "chevron-down");
    this.guard(b);
    b.addEventListener("click", (e) => fn(e));
    return b;
  }
  iconBtn(parent, icon, tip, fn) {
    const b = parent.createEl("button", { cls: "ptb-iconbtn", attr: { "aria-label": tip, title: tip } });
    (0, import_obsidian2.setIcon)(b, icon);
    this.guard(b);
    b.addEventListener("click", (e) => fn(e));
    return b;
  }
  dataBtn(parent, lbl, tip, fn) {
    const b = parent.createEl("button", { cls: "ptb-databtn", text: lbl, attr: { title: tip } });
    this.guard(b);
    b.addEventListener("click", (e) => fn(e));
    return b;
  }
  modeButton(parent, label, mode) {
    const b = parent.createEl("button", { cls: "ptb-mode" });
    b.createSpan({ text: label });
    const chip = b.createSpan({ cls: "ptb-chip" });
    if (mode === "fill") this.fillChip = chip;
    else if (mode === "text") this.textChip = chip;
    else this.hlChip = chip;
    this.guard(b);
    b.addEventListener("click", () => {
      this.mode = mode;
      this.plugin.settings.lastMode = mode;
      void this.plugin.saveSettings();
      this.plugin.updatePanels();
    });
    return b;
  }
  applyPick(color, evt) {
    const patch = this.mode === "fill" ? { bg: color } : this.mode === "text" ? { fg: color } : { bg: color, hl: true };
    this.plugin.applyFromUI(patch, evt);
  }
  swatch(parent, c) {
    const b = parent.createEl("button", {
      cls: "ptb-swatch",
      attr: { "aria-label": c, title: t("m.0_shift_row_ctrl_column", c) }
    });
    b.style.backgroundColor = c;
    this.guard(b);
    b.addEventListener("click", (e) => this.applyPick(c, e));
  }
  makeCustomInput(parent) {
    const inp = parent.createEl("input", { cls: "ptb-hidden-color", type: "color" });
    inp.addEventListener("change", () => {
      this.setPickerOpen(false);
      this.applyPick(inp.value, null);
    });
    return inp;
  }
  /** Native color inputs have no close API, swapping in a fresh input is the
   *  one reliable way to dismiss the popup, which lets "More colors…" toggle. */
  toggleCustomPicker() {
    if (this.pickerOpen) {
      const fresh = this.makeCustomInput(this.root);
      this.customInput.replaceWith(fresh);
      this.customInput = fresh;
      this.setPickerOpen(false);
      return;
    }
    const last = this.mode === "fill" ? this.plugin.settings.lastFill : this.mode === "text" ? this.plugin.settings.lastText : this.plugin.settings.lastHl;
    this.customInput.value = /^#[0-9a-fA-F]{6}$/.test(last) ? last : "#ffff00";
    this.customInput.click();
    this.setPickerOpen(true);
  }
  setPickerOpen(open) {
    this.pickerOpen = open;
    this.moreLabel.setText(open ? t("m.close_color_picker") : t("m.more_colors"));
  }
  refresh() {
    const perTable = this.layout !== "bar";
    this.mode = this.plugin.settings.lastMode;
    {
      this.fillBtn.toggleClass("is-active", this.mode === "fill");
      this.textBtn.toggleClass("is-active", this.mode === "text");
      this.hlBtn.toggleClass("is-active", this.mode === "hl");
      for (const [scope, b] of this.scopeBtns) b.toggleClass("is-active", this.plugin.uiScope === scope);
      if (this.scopeLabel) {
        const s2 = this.plugin.uiScope;
        this.scopeLabel.setText(s2 === "cell" ? t("m.cell") : s2 === "row" ? t("m.row") : t("m.column"));
      }
      this.fillChip.style.backgroundColor = this.plugin.settings.lastFill;
      this.textChip.style.backgroundColor = this.plugin.settings.lastText;
      this.hlChip.style.backgroundColor = this.plugin.settings.lastHl;
      if (document.activeElement === this.formulaInput) return;
    }
    const selected = this.plugin.selectionDisplay();
    this.fxTarget = selected?.target ?? this.plugin.resolveTarget(true);
    this.fxTableEl = this.plugin.targetTableEl();
    if (this.alignIcon) {
      (0, import_obsidian2.setIcon)(this.alignIcon, `align-${this.plugin.currentColumnAlign(this.fxTarget) ?? "left"}`);
    }
    const ref = selected ?? this.plugin.currentRef(this.fxTarget);
    if (ref) {
      this.refEl.setText(ref.ref);
      this.refEl.show();
    } else {
      this.refEl.hide();
    }
    this.summaryEl.setText(ref ? ref.summary : t("m.click_a_table_cell_to_begin"));
    this.fxLoaded = this.plugin.currentCellRaw(this.fxTarget) ?? "";
    this.formulaInput.value = this.fxLoaded;
    if (!perTable) return;
    const s = this.plugin.settings;
    const globals = {
      guides: s.cellRefs,
      striped: s.stripedRows,
      compact: s.compactTables,
      headerfill: s.fillHeaders,
      sticky: s.stickyHeaders,
      filters: s.filterRow
    };
    const tgt = this.fxTarget;
    void this.plugin.tableFlags(tgt).then((flags) => {
      if (this.fxTarget !== tgt) return;
      for (const [f, b] of this.tflagBtns) {
        b.toggleClass("is-active", flags[f] ?? globals[f]);
        b.toggleClass("ptb-override", flags[f] !== void 0);
      }
    });
  }
  /** Write the bar's text back to the cell it was loaded from. Enter and
   *  clicking away both commit; an unchanged value writes nothing. */
  commitFx() {
    const v = this.formulaInput.value;
    if (!this.fxTarget || v === this.fxLoaded) return;
    this.fxLoaded = v;
    void this.plugin.commitCellValue(v, this.fxTarget);
  }
};
var ColorToolbar = class {
  constructor(plugin) {
    this.plugin = plugin;
    const el2 = this.el = document.body.createDiv({ cls: "ptb-toolbar" });
    const head = el2.createDiv({ cls: "ptb-head" });
    const grip = head.createSpan({ cls: "ptb-grip" });
    (0, import_obsidian2.setIcon)(grip, "grip-vertical");
    head.createSpan({
      cls: "ptb-title",
      text: t("m.power_tables"),
      attr: { title: t("m.editing_view_targets_the_cell_at") }
    });
    const close = head.createSpan({ cls: "ptb-close", attr: { "aria-label": t("m.close") } });
    (0, import_obsidian2.setIcon)(close, "x");
    close.addEventListener("click", () => this.plugin.closeToolbar());
    this.makeDraggable(head);
    const body = el2.createDiv({ cls: "ptb-body" });
    this.ui = new PanelUI(plugin, body, plugin.panelLayout());
    const x = this.plugin.settings.toolbarX ?? window.innerWidth - 266;
    const y = this.plugin.settings.toolbarY ?? 96;
    el2.style.left = Math.max(8, Math.min(x, window.innerWidth - 80)) + "px";
    el2.style.top = Math.max(8, Math.min(y, window.innerHeight - 80)) + "px";
  }
  refresh() {
    this.ui.refresh();
  }
  destroy() {
    this.ui.destroy();
    this.el.remove();
  }
  makeDraggable(handle) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".ptb-close")) return;
      e.preventDefault();
      const dx = e.clientX - this.el.offsetLeft;
      const dy = e.clientY - this.el.offsetTop;
      const move = (ev) => {
        this.el.style.left = Math.max(0, Math.min(ev.clientX - dx, window.innerWidth - 60)) + "px";
        this.el.style.top = Math.max(0, Math.min(ev.clientY - dy, window.innerHeight - 40)) + "px";
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        this.plugin.settings.toolbarX = this.el.offsetLeft;
        this.plugin.settings.toolbarY = this.el.offsetTop;
        void this.plugin.saveSettings();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
  }
};
var PowerTablesView = class extends import_obsidian2.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.ui = null;
  }
  getViewType() {
    return VIEW_TYPE_PT;
  }
  getDisplayText() {
    return t("m.power_tables");
  }
  getIcon() {
    return "table";
  }
  async onOpen() {
    this.rebuildUI();
  }
  /** Rebuild from scratch, for when the bar takes sections away or gives them
   *  back: which half this panel owns is decided when it is built. */
  rebuildUI() {
    this.ui?.destroy();
    this.contentEl.empty();
    this.ui = new PanelUI(this.plugin, this.contentEl.createDiv({ cls: "ptb-sidebar" }), this.plugin.panelLayout());
  }
  async onClose() {
    this.ui?.destroy();
    this.ui = null;
  }
};
function floatModal(m) {
  const bg = m.containerEl.querySelector(".modal-bg");
  bg?.addClass("ptb-fmt-backdrop");
  m.containerEl.addClass("ptb-fmt-host");
  m.modalEl.addClass("ptb-fmt-floating");
  m.titleEl.addClass("ptb-fmt-grab");
  const place = (x, y) => {
    m.modalEl.addClass("ptb-fmt-placed");
    m.modalEl.style.left = Math.max(8, Math.min(x, window.innerWidth - 120)) + "px";
    m.modalEl.style.top = Math.max(8, Math.min(y, window.innerHeight - 60)) + "px";
  };
  m.titleEl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const rect = m.modalEl.getBoundingClientRect();
    place(rect.left, rect.top);
    const dx = e.clientX - rect.left;
    const dy = e.clientY - rect.top;
    const move = (ev) => place(ev.clientX - dx, ev.clientY - dy);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  });
}
var LinkCellModal = class extends import_obsidian2.Modal {
  constructor(app, text, url, onDone, onRemove = null) {
    super(app);
    this.text = text;
    this.url = url;
    this.onDone = onDone;
    this.onRemove = onRemove;
  }
  onOpen() {
    const editing = this.url !== "";
    this.modalEl.addClass("ptb-linkmodal");
    this.titleEl.setText(editing ? t("m.edit_link_2") : t("m.link_this_cell"));
    const fields = this.contentEl.createDiv({ cls: "ptb-fields" });
    this.field(fields, t("m.text_to_display"), this.text, t("m.what_the_cell_reads"), (v) => this.text = v);
    const addr = this.field(fields, t("m.address"), this.url, t("m.url_placeholder"), (v) => this.url = v);
    const btns = this.contentEl.createDiv({ cls: "ptb-modal-btns" });
    if (this.onRemove) {
      btns.createEl("button", { cls: "ptb-modal-far", text: t("m.remove_link") }).addEventListener("click", () => {
        this.close();
        void this.onRemove?.();
      });
    }
    btns.createEl("button", { cls: "mod-cta", text: editing ? t("m.save") : t("m.link") }).addEventListener(
      "click",
      () => this.commit()
    );
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    window.setTimeout(() => {
      addr.focus();
      addr.select();
    }, 0);
  }
  field(host, label, value, placeholder, onInput) {
    host.createEl("label", { text: label });
    const input = host.createEl("input", { attr: { type: "text", placeholder, spellcheck: "false" } });
    input.value = value;
    input.addEventListener("input", () => onInput(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      e.preventDefault();
      this.commit();
    });
    return input;
  }
  commit() {
    const url = this.url.trim();
    if (!url) return;
    this.close();
    void this.onDone(this.text.trim() || url, url);
  }
};
var DataValidationModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, target) {
    super(app);
    this.plugin = plugin;
    this.target = target;
  }
  onOpen() {
    this.titleEl.setText(t("m.data_validation_2"));
    floatModal(this);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.one_value_per_line_cells_in") + t("m.values_off_the_list_are_still")
    });
    this.ta = contentEl.createEl("textarea", {
      cls: "ptb-csv-input",
      attr: { rows: "8", placeholder: t("m.todo_doing_done") }
    });
    this.ta.value = this.plugin.columnList(this.target).join("\n");
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    const seed = btns.createEl("button", { text: t("m.from_column") });
    seed.setAttribute("title", t("m.fill_list_from_column"));
    seed.addEventListener("click", () => {
      const found = this.plugin.columnDistinctValues(this.target);
      this.ta.value = found.join("\n");
      this.ta.focus();
    });
    const cancel = btns.createEl("button", { text: t("m.cancel") });
    cancel.addEventListener("click", () => this.close());
    const clear = btns.createEl("button", { text: t("m.remove_list") });
    clear.addEventListener("click", () => {
      this.close();
      void this.plugin.setColumnList([], this.target);
    });
    const ok = btns.createEl("button", { text: t("m.save"), cls: "mod-cta" });
    ok.addEventListener("click", () => {
      const values = this.ta.value.split("\n");
      this.close();
      void this.plugin.setColumnList(values, this.target);
    });
    this.ta.focus();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var SummarizeModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, target, heads) {
    super(app);
    this.plugin = plugin;
    this.target = target;
    this.heads = heads;
    this.group = 0;
    this.value = 1;
    this.fn = "sum";
    const firstNum = this.plugin.numericColumns(target).find((c) => c !== 0);
    if (firstNum != null) this.value = firstNum;
  }
  onOpen() {
    this.titleEl.setText(t("m.summarize_table_2"));
    floatModal(this);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.groups_the_rows_by_one_column") + t("m.it_is_a_snapshot_run_it")
    });
    const cols = Object.fromEntries(this.heads.map((h, i) => [String(i), h || colLetter(i)]));
    new import_obsidian2.Setting(contentEl).setName(t("m.group_by")).addDropdown((d) => d.addOptions(cols).setValue(String(this.group)).onChange((v) => this.group = Number(v)));
    new import_obsidian2.Setting(contentEl).setName(t("m.summarize_2")).addDropdown((d) => d.addOptions(cols).setValue(String(this.value)).onChange((v) => this.value = Number(v))).addDropdown(
      (d) => d.addOptions({ sum: t("m.sum"), count: t("m.count"), avg: t("m.average"), min: t("m.min"), max: t("m.max") }).setValue(this.fn).onChange((v) => this.fn = v)
    );
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: t("m.insert_summary"), cls: "mod-cta" }).addEventListener("click", () => {
      this.close();
      void this.plugin.summarize(this.target, this.group, this.value, this.fn);
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var DedupeModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, target, heads) {
    super(app);
    this.plugin = plugin;
    this.target = target;
    this.heads = heads;
    this.cols = new Set(heads.map((_, i) => i));
  }
  onOpen() {
    this.titleEl.setText(t("m.remove_duplicate_rows_2"));
    floatModal(this);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.rows_repeating_an_earlier_one_on") + t("m.matching_ignores_case_untick_a_column")
    });
    const list2 = contentEl.createDiv({ cls: "ptb-flist" });
    this.heads.forEach((h, i) => {
      const row = list2.createEl("label", { cls: "ptb-fitem" });
      const box2 = row.createEl("input", { attr: { type: "checkbox" } });
      box2.checked = true;
      row.createSpan({ cls: "ptb-fitem-t", text: h || colLetter(i) });
      box2.addEventListener("change", () => box2.checked ? this.cols.add(i) : this.cols.delete(i));
    });
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: t("m.remove_duplicates_2"), cls: "mod-cta" }).addEventListener("click", () => {
      if (!this.cols.size) {
        new Notice2(t("m.tick_at_least_one_column_to"));
        return;
      }
      this.close();
      void this.plugin.removeDuplicates(this.target, [...this.cols].sort((a, b) => a - b));
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var TextToColumnsModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, target) {
    super(app);
    this.plugin = plugin;
    this.target = target;
    this.delim = " ";
  }
  onOpen() {
    this.titleEl.setText(t("m.text_to_columns_2"));
    floatModal(this);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.splits_the_targeted_column_on_a") + t("m.the_widest_value_decides_how_many")
    });
    let custom;
    new import_obsidian2.Setting(contentEl).setName(t("m.separator")).addDropdown(
      (d) => d.addOptions({ " ": t("m.space"), ",": t("m.comma"), ";": t("m.semicolon"), "	": t("m.tab"), "-": t("m.hyphen"), other: t("m.other") }).setValue(" ").onChange((v) => {
        this.delim = v === "other" ? custom.value : v;
        custom.toggleClass("ptb-fhide", v !== "other");
      })
    );
    custom = contentEl.createEl("input", {
      cls: "ptb-fsearch ptb-fhide",
      attr: { type: "text", placeholder: t("m.separator") }
    });
    custom.addEventListener("input", () => this.delim = custom.value);
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: t("m.split"), cls: "mod-cta" }).addEventListener("click", () => {
      if (!this.delim) {
        new Notice2(t("m.enter_a_separator_to_split_on"));
        return;
      }
      this.close();
      void this.plugin.textToColumns(this.target, this.delim);
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var FindReplaceModal = class extends import_obsidian2.Modal {
  constructor(app, plugin, target) {
    super(app);
    this.plugin = plugin;
    this.target = target;
    this.find = "";
    this.replace = "";
    this.matchCase = false;
    this.wholeCell = false;
  }
  onOpen() {
    this.titleEl.setText(t("m.find_and_replace_in_this_table"));
    floatModal(this);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.only_this_table_and_only_cells")
    });
    new import_obsidian2.Setting(contentEl).setName(t("m.find")).addText((t2) => t2.onChange((v) => this.find = v));
    new import_obsidian2.Setting(contentEl).setName(t("m.replace_with")).addText((t2) => t2.onChange((v) => this.replace = v));
    new import_obsidian2.Setting(contentEl).setName(t("m.match_case")).addToggle((t2) => t2.onChange((v) => this.matchCase = v));
    new import_obsidian2.Setting(contentEl).setName(t("m.whole_cell_only")).setDesc(t("m.replace_only_where_the_cell_is")).addToggle((t2) => t2.onChange((v) => this.wholeCell = v));
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: t("m.replace_all"), cls: "mod-cta" }).addEventListener("click", () => {
      if (!this.find) {
        new Notice2(t("m.enter_something_to_find"));
        return;
      }
      this.close();
      void this.plugin.findReplace(this.target, this.find, this.replace, {
        matchCase: this.matchCase,
        wholeCell: this.wholeCell
      });
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CsvImportModal = class extends import_obsidian2.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.text = "";
    this.target = null;
  }
  onOpen() {
    this.titleEl.setText(t("m.import_csv_excel_data_2"));
    floatModal(this);
    this.target = this.plugin.resolveTarget(true);
    const { contentEl } = this;
    contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.paste_rows_copied_from_excel_sheets")
    });
    const ta = contentEl.createEl("textarea", {
      cls: "ptb-csv-input",
      attr: { rows: "10", placeholder: t("e.csv_placeholder") }
    });
    ta.addEventListener("input", () => this.text = ta.value);
    const btns = contentEl.createDiv({ cls: "ptb-modal-btns" });
    const cancel = btns.createEl("button", { text: t("m.cancel") });
    cancel.addEventListener("click", () => this.close());
    const append = btns.createEl("button", { text: t("m.append_rows") });
    append.addEventListener("click", () => {
      this.close();
      void this.plugin.importCsv(this.text, "append", this.target);
    });
    const replace = btns.createEl("button", { text: t("m.replace_table"), cls: "mod-cta" });
    replace.addEventListener("click", () => {
      this.close();
      void this.plugin.importCsv(this.text, "replace", this.target);
    });
    ta.focus();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var FormulaModal = class extends import_obsidian2.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.target = null;
  }
  onOpen() {
    this.titleEl.setText(t("m.edit_cell_value_formula_2"));
    floatModal(this);
    this.target = this.plugin.resolveTarget(true);
    this.contentEl.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.formulas_start_with_and_use_excel")
    });
    const input = this.contentEl.createEl("input", {
      cls: "ptb-fx-modal-input",
      attr: { type: "text", spellcheck: "false" }
    });
    input.value = this.plugin.currentCellRaw(this.target) ?? "";
    const commit = () => {
      const v = input.value;
      this.close();
      void this.plugin.commitCellValue(v, this.target);
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
      }
    });
    const btns = this.contentEl.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    btns.createEl("button", { text: t("m.apply"), cls: "mod-cta" }).addEventListener("click", commit);
    window.setTimeout(() => {
      input.focus();
      input.select();
    }, 10);
  }
  onClose() {
    this.contentEl.empty();
  }
};
var RULE_OP_LABEL = {
  gt: t("m.greater_than"),
  lt: t("m.less_than"),
  eq: t("m.flt_equals"),
  contains: t("m.flt_contains"),
  between: t("m.flt_between"),
  empty: t("m.is_empty"),
  notempty: t("m.is_not_empty"),
  regex: t("m.rule_matches"),
  scale: t("m.color_scale_min_max"),
  bar: t("m.data_bar"),
  icon: t("m.rule_icon_set"),
  ge: t("m.rule_ge"),
  le: t("m.rule_le"),
  ne: t("m.rule_ne"),
  outside: t("m.rule_outside"),
  dup: t("m.rule_dup"),
  uniq: t("m.rule_uniq"),
  max: t("m.rule_max"),
  min: t("m.rule_min"),
  formula: t("m.rule_formula")
};
var RulesModal = class extends import_obsidian2.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.op = "gt";
    this.value = "";
    this.bg = null;
    this.fg = null;
    this.rules = [];
    this.editing = null;
    this.target = null;
  }
  onOpen() {
    this.titleEl.setText(t("m.conditional_color_rules"));
    floatModal(this);
    this.target = this.plugin.resolveTarget(true);
    void this.build();
  }
  /** Re-read the column's stored rules from the note, then render. */
  async build() {
    this.rules = await this.plugin.currentColumnRules(this.target);
    if (this.editing != null && this.editing >= this.rules.length) this.editing = null;
    this.render();
  }
  render() {
    const c = this.contentEl;
    c.empty();
    const ref = this.plugin.currentRef(this.target);
    const colName = ref ? ref.ref.match(/^[A-Z]+/)?.[0] ?? "?" : "?";
    c.createEl("p", {
      cls: "ptb-modal-desc",
      text: this.rules.length ? t("m.rules_for_column_0_checked_top", colName) : t("m.colors_every_matching_cell_in_column", colName)
    });
    if (this.rules.length) {
      const list2 = c.createDiv({ cls: "ptb-rulelist" });
      this.rules.forEach((r, i) => {
        const row = list2.createDiv({ cls: "ptb-rulerow" });
        if (this.editing === i) row.addClass("is-editing");
        const chips = row.createSpan({ cls: "ptb-rulechips" });
        const chipCols = r.op === "scale" ? scaleColors(r.value) ?? [null, null] : r.op === "bar" ? [r.value, null] : [r.bg, r.fg];
        for (const col of chipCols) {
          const chip = chips.createSpan({ cls: "ptb-rulechip" });
          if (col) chip.style.backgroundColor = col;
          else chip.addClass("ptb-chip-none");
        }
        const cond = r.op === "scale" || r.op === "bar" || r.op === "empty" || r.op === "notempty" ? RULE_OP_LABEL[r.op] : ["gt", "lt", "ge", "le", "eq", "ne", "contains", "between", "outside"].includes(r.op) ? t("e.flt_phrase", RULE_OP_LABEL[r.op], r.value) : `${RULE_OP_LABEL[r.op]} ${r.value}`;
        row.createSpan({ cls: "ptb-rulecond", text: cond });
        const edit = row.createEl("button", {
          cls: "ptb-iconbtn ptb-rulebtn",
          attr: { title: t("m.edit_this_rule"), "aria-label": t("m.edit_this_rule") }
        });
        (0, import_obsidian2.setIcon)(edit, "pencil");
        edit.addEventListener("click", () => {
          this.editing = i;
          this.op = r.op;
          this.value = r.value;
          this.bg = r.bg;
          this.fg = r.fg;
          if (r.op === "scale") {
            const sc = scaleColors(r.value);
            this.bg = sc?.[0] ?? null;
            this.fg = sc?.[1] ?? null;
          }
          if (r.op === "bar") this.bg = r.value;
          this.render();
        });
        const del = row.createEl("button", {
          cls: "ptb-iconbtn ptb-rulebtn",
          attr: { title: t("m.remove_this_rule_colors_it_painted"), "aria-label": t("m.remove_this_rule") }
        });
        (0, import_obsidian2.setIcon)(del, "trash-2");
        del.addEventListener("click", () => {
          const next = this.rules.filter((_, k) => k !== i);
          this.editing = null;
          void this.plugin.setColumnRules(next, this.target).then(() => this.build());
        });
      });
    }
    c.createDiv({ cls: "ptb-label", text: this.editing != null ? t("m.edit_rule_0", this.editing + 1) : t("m.new_rule") });
    const scale = this.op === "scale";
    const bar = this.op === "bar";
    const icon = this.op === "icon";
    const needsValue = !scale && !bar && !icon && !["empty", "notempty", "dup", "uniq", "max", "min"].includes(this.op);
    new import_obsidian2.Setting(c).setName(t("m.condition")).addDropdown(
      (d) => d.addOptions({
        gt: t("m.greater_than"),
        lt: t("m.less_than"),
        eq: t("m.flt_equals"),
        contains: t("m.flt_contains"),
        between: t("m.flt_between"),
        empty: t("m.is_empty"),
        notempty: t("m.is_not_empty"),
        regex: t("m.matches_pattern"),
        scale: t("m.color_scale_min_max"),
        bar: t("m.data_bar"),
        icon: t("m.rule_icon_set"),
        ge: t("m.rule_ge"),
        le: t("m.rule_le"),
        ne: t("m.rule_ne"),
        outside: t("m.rule_outside"),
        dup: t("m.rule_dup"),
        uniq: t("m.rule_uniq"),
        max: t("m.rule_max"),
        min: t("m.rule_min"),
        formula: t("m.rule_formula")
      }).setValue(this.op).onChange((v) => {
        this.op = v;
        this.render();
      })
    ).addText((t2) => {
      t2.setPlaceholder(
        this.op === "between" || this.op === "outside" ? t("m.min_max_e_g_10_20") : this.op === "formula" ? t("m.rule_formula_placeholder") : this.op === "regex" ? t("m.pattern_e_g_f_150") : t("m.value_e_g_0")
      ).setValue(needsValue ? this.value : "").setDisabled(!needsValue).onChange((v) => this.value = v);
    });
    if (bar) {
      c.createEl("p", {
        cls: "ptb-modal-desc",
        text: t("m.a_bar_behind_every_numeric_cell") + t("m.it_is_drawn_on_screen_and")
      });
    }
    if (icon) {
      c.createEl("p", {
        cls: "ptb-modal-desc",
        text: t("m.a_mark_before_every_numeric_cell") + t("m.drawn_on_screen_and_never_written")
      });
      new import_obsidian2.Setting(c).setName(t("m.icons")).addDropdown(
        (d) => d.addOptions({ arrows: "\u25B2 \u25AC \u25BC   arrows", traffic: t("m.traffic_lights"), symbols: "\u2713 ! \u2717   symbols" }).setValue(ICON_SETS.includes(this.value) ? this.value : "arrows").onChange((v) => this.value = v)
      );
    }
    if (icon) {
      const btns0 = c.createDiv({ cls: "ptb-modal-btns" });
      btns0.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
      const label = this.editing != null ? t("m.update_rule") : t("m.add_rule");
      btns0.createEl("button", { text: label, cls: "mod-cta" }).addEventListener("click", () => {
        const rule = this.currentRule();
        if (!rule) return;
        const next = this.rules.slice();
        if (this.editing != null) next[this.editing] = rule;
        else next.push(rule);
        this.close();
        void this.plugin.setColumnRules(next, this.target);
      });
      return;
    }
    c.createDiv({ cls: "ptb-label", text: scale ? t("m.low_fill_column_minimum") : bar ? t("m.bar_color") : t("m.cell_fill") });
    this.swatchRow(
      c.createDiv({ cls: "ptb-rule-swatches" }),
      scale || bar ? ["#FFFFFF", ...this.plugin.palette().slice(8, 16)] : ["#FFFFFF", ...this.plugin.palette().slice(8, 16), null],
      (v) => this.bg = v,
      () => this.bg,
      t("m.no_fill_this_rule_leaves_cell")
    );
    if (!bar) {
      c.createDiv({ cls: "ptb-label", text: scale ? t("m.high_fill_column_maximum") : t("m.text_color") });
      this.swatchRow(
        c.createDiv({ cls: "ptb-rule-swatches" }),
        scale ? ["#FFFFFF", ...this.plugin.palette().slice(8, 16)] : ["#FFFFFF", ...this.plugin.palette().slice(16, 24), null],
        (v) => this.fg = v,
        () => this.fg,
        t("m.no_text_color_this_rule_leaves")
      );
    }
    const btns = c.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    if (this.editing != null) {
      const idx = this.editing;
      btns.createEl("button", { text: t("m.update_rule"), cls: "mod-cta" }).addEventListener("click", () => {
        const rule = this.currentRule();
        if (!rule) return;
        const next = this.rules.slice();
        next[idx] = rule;
        this.close();
        void this.plugin.setColumnRules(next, this.target);
      });
    } else {
      if (!bar) {
        btns.createEl("button", { text: t("m.apply_once") }).addEventListener("click", () => {
          const rule = this.currentRule();
          if (!rule) return;
          this.close();
          void this.plugin.applyRule(rule, this.target);
        });
      }
      btns.createEl("button", { text: t("m.add_rule"), cls: "mod-cta" }).addEventListener("click", () => {
        const rule = this.currentRule();
        if (!rule) return;
        this.close();
        void this.plugin.setColumnRules([...this.rules, rule], this.target);
      });
    }
  }
  /** The dialog's current rule, validated; null (with a Notice) when incomplete. */
  currentRule() {
    if (["empty", "notempty", "dup", "uniq", "max", "min"].includes(this.op)) return { op: this.op, value: "", bg: this.bg, fg: this.fg };
    if (this.op === "formula") {
      const f = this.value.trim();
      if (!f.startsWith("=")) {
        new Notice2(t("m.rule_formula_needs_eq"));
        return null;
      }
      return { op: "formula", value: f, bg: this.bg, fg: this.fg };
    }
    if (this.op === "scale") {
      if (!this.bg || !this.fg) {
        new Notice2(t("m.pick_a_low_and_a_high"));
        return null;
      }
      return { op: "scale", value: `${this.bg}~${this.fg}`, bg: null, fg: null };
    }
    if (this.op === "bar") {
      if (!this.bg) {
        new Notice2(t("m.pick_a_color_for_the_bar"));
        return null;
      }
      return { op: "bar", value: this.bg, bg: null, fg: null };
    }
    if (this.op === "icon") {
      const set = ICON_SETS.includes(this.value) ? this.value : "arrows";
      return { op: "icon", value: set, bg: null, fg: null };
    }
    if (this.op === "between" || this.op === "outside") {
      const v = this.value.replace(/\s+(?:to|–|—)\s+/i, "~");
      const parts = v.split("~");
      if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
        new Notice2(t("m.between_needs_two_values_like_10"));
        return null;
      }
      return { op: this.op, value: `${parts[0].trim()}~${parts[1].trim()}`, bg: this.bg, fg: this.fg };
    }
    if (this.op === "regex") {
      const clean = this.value.replace(/[:"|;]/g, "").trim();
      if (!clean) {
        new Notice2(t("m.enter_a_pattern_note_and_can"));
        return null;
      }
      try {
        new RegExp(clean, "i");
      } catch {
        new Notice2(t("m.that_pattern_isn_t_a_valid"));
        return null;
      }
      return { op: "regex", value: clean, bg: this.bg, fg: this.fg };
    }
    return { op: this.op, value: this.value, bg: this.bg, fg: this.fg };
  }
  swatchRow(parent, colors, set, get, noneTitle) {
    const btns = [];
    const sync = () => btns.forEach((b) => b.toggleClass("is-active", (b.dataset.c || null) === get()));
    for (const col of colors) {
      const b = parent.createEl("button", {
        cls: "ptb-swatch ptb-rule-swatch",
        attr: { title: col ?? noneTitle }
      });
      if (col) b.style.backgroundColor = col;
      else b.addClass("ptb-noicon");
      b.dataset.c = col ?? "";
      b.addEventListener("click", (e) => {
        e.preventDefault();
        set(col);
        sync();
      });
      btns.push(b);
    }
    sync();
  }
  onClose() {
    this.contentEl.empty();
  }
};
var FormatCellsModal = class extends import_obsidian2.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.spec = {
      kind: "number",
      decimals: 2,
      thousands: true,
      negative: "minus",
      symbol: "$",
      datePattern: "mdy",
      timePattern: "h12"
    };
    this.numValue = -1234.1;
    this.timeValue = { h: 13, min: 30, s: 55 };
    this.kindBtns = [];
    this.sticky = false;
    /** Cell pinned at open; Apply commits here (the pinned-target invariant). */
    this.target = null;
    /** Scope the sticky row was last rendered for; guards against rebuilds. */
    this.renderedScope = null;
    const now = /* @__PURE__ */ new Date();
    this.dateValue = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    this.target = plugin.resolveTarget(true);
    const tag = plugin.currentStickyTag(this.target);
    const stickySpec = tag ? fmtFromTag(tag) : null;
    if (stickySpec) {
      this.spec = stickySpec;
      this.sticky = true;
    }
    const raw = plugin.currentCellRaw(this.target);
    if (!raw) return;
    const clean = raw.replace(/<[^>]*>/g, "").replace(/[*_~=`]/g, "").trim();
    const d = parseDateCell(clean);
    const t2 = parseTimeCell(clean);
    const n = parseNumeric(raw);
    if (d) {
      this.dateValue = d;
      if (!stickySpec) this.spec.kind = "date";
    } else if (t2) {
      this.timeValue = t2;
      if (!stickySpec) this.spec.kind = "time";
    } else if (n) {
      this.numValue = n.value;
      if (!stickySpec && n.currency) {
        this.spec.kind = "currency";
        this.spec.symbol = n.currency;
      }
    }
  }
  onOpen() {
    this.plugin.fmtModal = this;
    this.titleEl.setText(t("m.format_cells_2"));
    const c = this.contentEl;
    c.createEl("p", {
      cls: "ptb-modal-desc",
      text: t("m.rewrites_matching_cells_in_the_chosen")
    });
    const kinds = c.createDiv({ cls: "ptb-modes" });
    const defs = [
      ["number", t("m.number")],
      ["currency", t("m.currency")],
      ["percent", t("m.percent")],
      ["date", t("m.date")],
      ["time", t("m.time")],
      ["scientific", t("e.fmt_scientific")],
      ["elapsed", t("e.fmt_elapsed")],
      ["custom", t("e.fmt_custom")]
    ];
    for (const [kind, lbl] of defs) {
      const b = kinds.createEl("button", { cls: "ptb-mode", text: lbl });
      b.addEventListener("click", (e) => {
        e.preventDefault();
        this.spec.kind = kind;
        this.render();
      });
      this.kindBtns.push([kind, b]);
    }
    this.sampleEl = c.createDiv({ cls: "ptb-fmt-sample" });
    this.optsEl = c.createDiv({ cls: "ptb-fmt-opts" });
    this.stickyEl = c.createDiv({ cls: "ptb-fmt-sticky" });
    const btns = c.createDiv({ cls: "ptb-modal-btns" });
    btns.createEl("button", { text: t("m.cancel") }).addEventListener("click", () => this.close());
    this.applyBtn = btns.createEl("button", { cls: "mod-cta" });
    this.applyBtn.addEventListener("click", () => {
      const spec = { ...this.spec };
      const sticky = this.sticky;
      const target = this.target;
      this.close();
      void this.plugin.applyFormat(spec, sticky, target);
    });
    this.float();
    this.refreshScope();
    this.render();
  }
  /** Keep the Apply button and the sticky checkbox in step with the panel's
   *  Apply-to scope. Rebuild only on a real scope change: updatePanels runs
   *  on every document pointerup, and emptying stickyEl mid-click destroyed
   *  the checkbox under the press, so it could never be ticked. */
  refreshScope() {
    if (!this.applyBtn) return;
    const scope = this.plugin.uiScope;
    if (scope === this.renderedScope) return;
    this.renderedScope = scope;
    this.applyBtn.setText(t("m.apply_to_0", t("m.scope_" + scope)));
    this.stickyEl.empty();
    if (scope === "cell") return;
    const box2 = this.stickyEl.createEl("input", { attr: { type: "checkbox", id: "ptb-sticky-box" } });
    box2.checked = this.sticky;
    box2.addEventListener("change", () => this.sticky = box2.checked);
    this.stickyEl.createEl("label", {
      text: t("m.keep_formatting_this_0_new_and", t("m.scope_" + scope)),
      attr: { for: "ptb-sticky-box" }
    });
  }
  /** Turn the modal into a floating tool window: transparent click-through
   *  backdrop, draggable by its title, position remembered across opens. */
  float() {
    const bg = this.containerEl.querySelector(".modal-bg");
    bg?.addClass("ptb-fmt-backdrop");
    this.containerEl.addClass("ptb-fmt-host");
    this.modalEl.addClass("ptb-fmt-floating");
    const x = this.plugin.settings.fmtModalX;
    const y = this.plugin.settings.fmtModalY;
    if (x != null && y != null) this.place(x, y);
    this.titleEl.addClass("ptb-fmt-grab");
    this.titleEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const rect = this.modalEl.getBoundingClientRect();
      this.place(rect.left, rect.top);
      const dx = e.clientX - rect.left;
      const dy = e.clientY - rect.top;
      const move = (ev) => this.place(ev.clientX - dx, ev.clientY - dy);
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        const r = this.modalEl.getBoundingClientRect();
        this.plugin.settings.fmtModalX = Math.round(r.left);
        this.plugin.settings.fmtModalY = Math.round(r.top);
        void this.plugin.saveSettings();
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
  }
  place(x, y) {
    this.modalEl.addClass("ptb-fmt-placed");
    this.modalEl.style.left = Math.max(8, Math.min(x, window.innerWidth - 120)) + "px";
    this.modalEl.style.top = Math.max(8, Math.min(y, window.innerHeight - 60)) + "px";
  }
  sampleText() {
    const s = this.spec;
    if (s.kind === "date") return formatDateSpec(this.dateValue, s.datePattern);
    if (s.kind === "time") return formatTimeSpec(this.timeValue, s.timePattern);
    return formatBySpec(this.numValue, s);
  }
  render() {
    const s = this.spec;
    for (const [kind, b] of this.kindBtns) b.toggleClass("is-active", s.kind === kind);
    this.sampleEl.setText(this.sampleText());
    this.sampleEl.toggleClass(
      "is-red",
      this.numValue < 0 && s.kind !== "date" && s.kind !== "time" && (s.negative === "red" || s.negative === "redparen")
    );
    const o = this.optsEl;
    o.empty();
    if (s.kind === "date") {
      this.chipRow(
        o,
        t("m.format"),
        DATE_PATTERNS,
        s.datePattern,
        (id) => s.datePattern = id,
        (id) => formatDateSpec(this.dateValue, id)
      );
      return;
    }
    if (s.kind === "time") {
      this.chipRow(
        o,
        t("m.format"),
        TIME_PATTERNS,
        s.timePattern,
        (id) => s.timePattern = id,
        (id) => formatTimeSpec(this.timeValue, id)
      );
      return;
    }
    if (s.kind === "elapsed") {
      this.chipRow(
        o,
        t("e.fmt_elapsed_base"),
        ["h", "m", "s"],
        s.elapsedBase ?? "h",
        (id) => s.elapsedBase = id,
        (id) => t("e.fmt_elapsed_" + id)
      );
      o.createDiv({ cls: "setting-item-description", text: t("e.fmt_elapsed_help") });
      return;
    }
    const unitRow = () => new import_obsidian2.Setting(o).setName(t("e.fmt_unit")).setDesc(t("e.fmt_unit_help")).addText((tx) => {
      tx.setPlaceholder("mm").setValue(s.unit ?? "");
      tx.inputEl.addEventListener("input", () => {
        s.unit = tx.getValue().replace(/[|:<>"\d]/g, "").trim().slice(0, 12) || void 0;
        this.sampleEl.setText(this.sampleText());
      });
    });
    if (s.kind === "custom") {
      new import_obsidian2.Setting(o).setName(t("e.fmt_pattern")).setDesc(t("e.fmt_pattern_help")).addText((tx) => {
        tx.setPlaceholder('#,##0.00" kg";(#,##0.00" kg")').setValue(s.pattern ?? "0.00");
        tx.inputEl.addEventListener("input", () => {
          s.pattern = tx.getValue() || "0";
          this.sampleEl.setText(this.sampleText());
        });
      });
      unitRow();
      return;
    }
    if (s.kind === "currency") {
      o.createDiv({ cls: "ptb-label", text: t("m.symbol") });
      const row = o.createDiv({ cls: "ptb-fmt-chips" });
      const presets = ["$", "\u20AC", "\xA3", "\xA5"];
      const chips = [];
      const sync = () => chips.forEach((b) => b.toggleClass("is-active", s.symbol === b.textContent));
      const custom = row.createEl("input", {
        cls: "ptb-fmt-custom",
        attr: { type: "text", placeholder: t("m.other"), maxlength: "4", spellcheck: "false" }
      });
      for (const sym of presets) {
        const b = row.createEl("button", { cls: "ptb-fmt-chip", text: sym });
        b.addEventListener("click", (e) => {
          e.preventDefault();
          s.symbol = sym;
          custom.value = "";
          this.render();
        });
        chips.push(b);
      }
      row.append(custom);
      if (!presets.includes(s.symbol)) custom.value = s.symbol;
      custom.addEventListener("input", () => {
        s.symbol = custom.value.replace(/["|:<>]/g, "").trim() || "$";
        this.sampleEl.setText(this.sampleText());
        sync();
      });
      sync();
    }
    new import_obsidian2.Setting(o).setName(t("m.decimal_places")).addDropdown((d) => {
      for (let i = 0; i <= 6; i++) d.addOption(String(i), String(i));
      d.setValue(String(s.decimals)).onChange((v) => {
        s.decimals = +v;
        this.render();
      });
    });
    if (s.kind === "number") {
      new import_obsidian2.Setting(o).setName(t("m.thousands_separator")).addToggle(
        (t2) => t2.setValue(s.thousands).onChange((v) => {
          s.thousands = v;
          this.render();
        })
      );
    }
    if (s.kind === "number" || s.kind === "scientific") unitRow();
    if (s.kind !== "percent" && s.kind !== "scientific") {
      o.createDiv({ cls: "ptb-label", text: t("m.negative_numbers") });
      const row = o.createDiv({ cls: "ptb-fmt-chips" });
      const negSample = -Math.abs(this.numValue);
      const styles = [
        ["minus", false],
        ["red", true],
        ["paren", false],
        ["redparen", true]
      ];
      for (const [st, red] of styles) {
        this.chip(row, formatBySpec(negSample, { ...s, negative: st }), s.negative === st, red, () => s.negative = st);
      }
    }
  }
  chipRow(parent, label, ids, current2, set, render) {
    parent.createDiv({ cls: "ptb-label", text: label });
    const row = parent.createDiv({ cls: "ptb-fmt-chips" });
    for (const id of ids) this.chip(row, render(id), current2 === id, false, () => set(id));
  }
  chip(parent, label, active, red, pick) {
    const b = parent.createEl("button", { cls: "ptb-fmt-chip", text: label });
    b.toggleClass("is-active", active);
    b.toggleClass("is-red", red);
    b.addEventListener("click", (e) => {
      e.preventDefault();
      pick();
      this.render();
    });
  }
  onClose() {
    this.plugin.fmtModal = null;
    this.contentEl.empty();
  }
};
var PowerTablesSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    /** Which settings tab is showing; kept across re-renders. */
    this.activeTab = "panel";
    /** Current search filter; when set, matching settings show across all tabs. */
    this.query = "";
    /** The one open help popover, if any, and the icon it hangs from. */
    this.helpEl = null;
    this.helpAnchor = null;
    this.helpPinned = false;
    this.helpCleanup = null;
    /** Saving on every keystroke of a palette would write the file constantly.
     *  Kept on the tab, not in a render closure, so a redraw mid-edit reuses it. */
    this.savePalette = (0, import_obsidian2.debounce)(() => void this.plugin.saveSettings(), 400, true);
    this.plugin = plugin;
  }
  hide() {
    this.closeHelp();
  }
  closeHelp() {
    this.helpCleanup?.();
    this.helpCleanup = null;
    this.helpEl?.remove();
    this.helpEl = null;
    this.helpAnchor = null;
    this.helpPinned = false;
  }
  /** Show the help popover for `icon`: a soft theme-colored card rather than
   *  the native black tooltip. Opens instantly on hover; a click pins it so
   *  it survives the pointer leaving; Esc, a click elsewhere, or scrolling
   *  closes it. Opening for a new icon replaces the old popover. */
  openHelp(icon, text, pin) {
    if (this.helpAnchor === icon && this.helpEl) {
      if (pin) this.helpPinned = true;
      return;
    }
    this.closeHelp();
    const el2 = document.body.createDiv({ cls: "ptb-help-pop", text });
    this.helpEl = el2;
    this.helpAnchor = icon;
    this.helpPinned = pin;
    const r = icon.getBoundingClientRect();
    el2.style.left = Math.max(8, Math.min(r.left - 12, window.innerWidth - el2.offsetWidth - 8)) + "px";
    const below = r.bottom + 8;
    el2.style.top = (below + el2.offsetHeight > window.innerHeight - 8 ? r.top - el2.offsetHeight - 8 : below) + "px";
    const onDocDown = (e) => {
      if (e.target instanceof Node && (el2.contains(e.target) || icon.contains(e.target))) return;
      this.closeHelp();
    };
    const onKey = (e) => {
      if (e.key === "Escape") this.closeHelp();
    };
    const onScroll = () => this.closeHelp();
    document.addEventListener("pointerdown", onDocDown, true);
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("scroll", onScroll, true);
    this.helpCleanup = () => {
      document.removeEventListener("pointerdown", onDocDown, true);
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("scroll", onScroll, true);
    };
  }
  /** Redraw when the rows themselves change. Obsidian 1.13 rebuilds the tab
   *  from getSettingDefinitions(); older builds have only the fallback renderer. */
  refresh() {
    this.closeHelp();
    const tab = this;
    if (tab.update) tab.update();
    else this.renderFallback();
  }
  /** A small help icon after the setting name carrying the deeper "what does
   *  this actually do" explanation; hover shows it instantly, a click pins it
   *  open (the desc stays one line). No aria-label here: Obsidian auto-shows
   *  its native black tooltip for any labeled element, which doubled up with
   *  the popover. */
  addHelp(st, text) {
    const ic = st.nameEl.createSpan({ cls: "ptb-setting-help" });
    (0, import_obsidian2.setIcon)(ic, "help-circle");
    ic.addEventListener("mouseenter", () => this.openHelp(ic, text, false));
    ic.addEventListener("mouseleave", () => {
      if (!this.helpPinned && this.helpAnchor === ic) this.closeHelp();
    });
    ic.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this.helpPinned && this.helpAnchor === ic) this.closeHelp();
      else this.openHelp(ic, text, true);
    });
  }
  /** Obsidian 1.13 and up builds the tab from these and never calls display():
   *  one native page per section, standing in for the tab bar the fallback
   *  draws for older builds.
   *
   *  Every row renders itself rather than declaring a `control`. A declarative
   *  control writes through Obsidian's generic setControlValue, and these
   *  settings do more than store a value: they repaint live tables and reopen
   *  the panel, so they have to stay on the plugin's own save path. */
  getSettingDefinitions() {
    const pages = this.buildPages();
    const rowsOf = new Map(pages.map((p) => [p.label, p.rows]));
    return [
      {
        name: "",
        searchable: false,
        // it is a masthead, not a setting
        render: (s) => {
          s.settingEl.empty();
          this.renderAbout(s.settingEl);
        }
      },
      {
        type: "group",
        search: {
          placeholder: t("m.search_settings"),
          // the entries here are whole sections, so a section stays up when
          // anything inside it matches. Obsidian's own search box, top left,
          // reaches the individual settings.
          match: (def, query) => {
            const q = query.trim().toLowerCase();
            if (!q) return true;
            const has = (v) => (v ?? "").toLowerCase().includes(q);
            return (rowsOf.get(def.name) ?? []).some(
              (r) => has(r.name) || has(r.desc) || (r.aliases ?? []).some(has)
            );
          }
        },
        items: pages.map(
          (p) => ({
            type: "page",
            name: p.label,
            items: p.rows.map(
              (r) => ({
                name: r.name,
                desc: r.desc,
                // searching the section name still finds its rows, the way
                // a heading match opened the whole section in the tab bar
                aliases: [...r.aliases ?? [], p.label],
                render: (s) => {
                  const teardown = r.build?.(s);
                  if (r.help) this.addHelp(s, r.help);
                  return teardown;
                }
              })
            )
          })
        )
      }
    ];
  }
  /** What this plugin is and which build is running, above the section list.
   *  Name and version are read off the manifest so they cannot drift from the
   *  released build; the description is localized, which the manifest is not. */
  renderAbout(el2) {
    el2.addClass("ptb-about");
    const head = el2.createDiv({ cls: "ptb-about-head" });
    head.createSpan({ cls: "ptb-about-name", text: this.plugin.manifest.name });
    head.createSpan({ cls: "ptb-about-version", text: "v" + this.plugin.manifest.version });
    el2.createDiv({ cls: "ptb-about-desc", text: t("e.about_desc") });
    const support = el2.createDiv({ cls: "ptb-about-support" });
    support.createEl("a", { text: t("m.buy_me_a_coffee"), href: "https://buymeacoffee.com/powerplugins" });
    support.createSpan({
      text: t("e.about_support", this.plugin.manifest.name)
    });
  }
  /** The pre-1.13 renderer: every section on one page, with a tab bar and a
   *  search box of our own because there was no declarative API to hand the
   *  work to. Obsidian 1.13 and up ignores this and renders the definitions
   *  above instead, so the two only ever differ in how they draw, never in
   *  what they draw. */
  display() {
    this.renderFallback();
  }
  renderFallback() {
    const root = this.containerEl;
    root.empty();
    this.closeHelp();
    const pages = this.buildPages();
    if (!pages.some((p) => p.id === this.activeTab)) this.activeTab = pages[0].id;
    this.renderAbout(root.createDiv({ cls: "ptb-about-standalone" }));
    const searchWrap = root.createDiv({ cls: "ptb-settings-search" });
    const searchInput = searchWrap.createEl("input", { cls: "ptb-settings-search-input" });
    searchInput.type = "search";
    searchInput.placeholder = t("m.search_settings");
    searchInput.value = this.query;
    const tabBar = root.createDiv({ cls: "ptb-settings-tabs" });
    const body = root.createDiv({ cls: "ptb-settings-body" });
    for (const p of pages) {
      const sec = body.createDiv({ cls: "ptb-settings-section" });
      sec.dataset.tab = p.id;
      sec.dataset.name = p.label.toLowerCase();
      new import_obsidian2.Setting(sec).setName(p.label).setHeading();
      for (const r of p.rows) {
        const st = new import_obsidian2.Setting(sec).setName(r.name);
        if (r.desc) st.setDesc(r.desc);
        if (r.aliases?.length) st.settingEl.dataset.ptbAlias = r.aliases.join(" ").toLowerCase();
        r.build?.(st);
        if (r.help) this.addHelp(st, r.help);
      }
    }
    const setVisible = (el2, v) => el2.style.display = v ? "" : "none";
    const applyView = () => {
      const q = this.query.trim().toLowerCase();
      setVisible(tabBar, !q);
      for (const sec of Array.from(body.children)) {
        const items = Array.from(
          sec.querySelectorAll(":scope > .setting-item:not(.setting-item-heading)")
        );
        if (!q) {
          for (const it of items) setVisible(it, true);
          setVisible(sec, sec.dataset.tab === this.activeTab);
          continue;
        }
        const nameHit = (sec.dataset.name ?? "").includes(q);
        let anyHit = false;
        for (const it of items) {
          const name = it.querySelector(".setting-item-name")?.textContent?.toLowerCase() ?? "";
          const desc = it.querySelector(".setting-item-description")?.textContent?.toLowerCase() ?? "";
          const hit = nameHit || name.includes(q) || desc.includes(q) || (it.dataset.ptbAlias ?? "").includes(q);
          setVisible(it, hit);
          if (hit) anyHit = true;
        }
        setVisible(sec, anyHit);
      }
    };
    for (const p of pages) {
      const btn = tabBar.createEl("button", { text: p.label, cls: "ptb-settings-tab" });
      btn.toggleClass("is-active", p.id === this.activeTab);
      btn.onclick = () => {
        if (this.activeTab === p.id) return;
        this.activeTab = p.id;
        for (const other of Array.from(tabBar.children)) other.toggleClass("is-active", other === btn);
        applyView();
      };
    }
    searchInput.addEventListener("input", () => {
      this.query = searchInput.value;
      applyView();
    });
    applyView();
  }
  /** Every row of the settings tab, in order, as plain data: the one source
   *  both renderers draw from, so they cannot drift apart. */
  buildPages() {
    const general = [
      {
        name: t("e.set_language"),
        desc: t("e.set_language_desc"),
        help: t("e.set_language_help"),
        build: (s) => {
          s.addDropdown(
            (d) => d.addOption("auto", t("e.lang_auto")).addOption("ja", "\u65E5\u672C\u8A9E").addOption("en", "English").setValue(loadLangSetting()).onChange((v) => {
              storeLangSetting(v);
              new Notice2(t("e.lang_reload"), 1e4);
            })
          );
        }
      },
      {
        name: t("m.show_notifications"),
        desc: t("m.show_popup_notices_from_power_tables"),
        help: t("m.when_off_power_tables_suppresses_every"),
        build: (s) => {
          s.addToggle(
            (t2) => t2.setValue(this.plugin.settings.showNotifications).onChange(async (v) => {
              this.plugin.settings.showNotifications = v;
              await this.plugin.saveSettings();
            })
          );
        }
      }
    ];
    const panel = [];
    const appearance = [];
    const palette = [];
    panel.push({
      name: t("m.panel_style"),
      desc: t("m.where_the_power_tables_panel_lives"),
      help: t("m.the_panel_is_the_control_surface"),
      build: (s) => {
        s.addDropdown(
          (d) => d.addOptions({ sidebar: t("m.sidebar_pane"), floating: t("m.floating_panel") }).setValue(this.plugin.settings.panelMode).onChange(async (v) => {
            this.plugin.settings.panelMode = v;
            await this.plugin.saveSettings();
            void this.plugin.openPanel();
          })
        );
      }
    });
    panel.push({
      name: t("m.table_toolbar"),
      desc: t("m.dock_a_formatting_row_and_a"),
      help: t("m.puts_the_per_cell_tools_where"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.tableBar).onChange(async (v) => {
            this.plugin.settings.tableBar = v;
            await this.plugin.saveSettings();
            this.plugin.refreshSurfaces();
          })
        );
      }
    });
    panel.push({
      name: t("m.auto_open_panel"),
      desc: t("m.reveal_the_panel_whenever_you_start"),
      help: t("m.putting_the_cursor_in_a_table"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.autoOpenSidebar).onChange(async (v) => {
            this.plugin.settings.autoOpenSidebar = v;
            await this.plugin.saveSettings();
          })
        );
      }
    });
    panel.push({
      name: t("m.open_panel_on_startup"),
      help: t("m.opens_the_panel_as_soon_as"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.openOnStart).onChange(async (v) => {
            this.plugin.settings.openOnStart = v;
            await this.plugin.saveSettings();
          })
        );
      }
    });
    appearance.push({
      name: t("m.cell_reference_guides"),
      desc: t("m.show_excel_style_column_letters_above"),
      help: t("m.paints_column_letters_a_b_c"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.cellRefs).onChange(async (v) => {
            this.plugin.settings.cellRefs = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.striped_rows"),
      desc: t("m.subtly_tint_alternating_table_rows_the"),
      help: t("m.tints_every_other_row_so_wide"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.stripedRows).onChange(async (v) => {
            this.plugin.settings.stripedRows = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.fill_handle"),
      desc: t("m.put_excel_s_small_square_on"),
      help: t("m.drag_the_square_on_the_bottom"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.fillHandle).onChange(async (v) => {
            this.plugin.settings.fillHandle = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.compact_tables"),
      desc: t("m.reduce_table_cell_padding_the_panel"),
      help: t("m.cuts_cell_padding_so_dense_tables"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.compactTables).onChange(async (v) => {
            this.plugin.settings.compactTables = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.header_fill"),
      desc: t("m.fill_every_table_s_header_row"),
      help: t("m.paints_every_table_s_header_row"),
      build: (s) => {
        s.addColorPicker(
          (cp) => cp.setValue(this.plugin.settings.headerFill).onChange(async (v) => {
            this.plugin.settings.headerFill = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.fillHeaders).onChange(async (v) => {
            this.plugin.settings.fillHeaders = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.header_fill_in_dark_mode"),
      desc: t("m.color_used_for_the_header_fill"),
      help: t("m.a_separate_header_color_used_only"),
      build: (s) => {
        s.addColorPicker(
          (cp) => cp.setValue(this.plugin.settings.headerFillDark || this.plugin.settings.headerFill).onChange(async (v) => {
            this.plugin.settings.headerFillDark = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.sticky_headers"),
      desc: t("m.keep_the_header_row_pinned_while"),
      help: t("m.pins_the_header_row_to_the"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.stickyHeaders).onChange(async (v) => {
            this.plugin.settings.stickyHeaders = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("e.autofilter"),
      desc: t("m.a_filter_button_on_every_column"),
      help: t("m.puts_excel_s_filter_button_on"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.filterRow).onChange(async (v) => {
            this.plugin.settings.filterRow = v;
            await this.plugin.saveSettings();
            this.plugin.applyAppearance();
          })
        );
      }
    });
    appearance.push({
      name: t("m.hide_cell_markup_while_editing"),
      desc: t("m.in_live_preview_collapse_the_span"),
      help: t("m.colors_and_formats_live_in_a"),
      build: (s) => {
        s.addToggle(
          (t2) => t2.setValue(this.plugin.settings.hideMarkup).onChange(async (v) => {
            this.plugin.settings.hideMarkup = v;
            await this.plugin.saveSettings();
            this.app.workspace.updateOptions();
          })
        );
      }
    });
    palette.push({
      name: t("m.palette"),
      desc: t("m.the_colors_offered_by_the_panel"),
      help: t("m.these_are_the_swatches_you_click"),
      build: (s) => {
        s.addTextArea(
          (ta) => ta.setValue(this.plugin.settings.palette).onChange((v) => {
            this.plugin.settings.palette = v;
            this.savePalette();
          })
        );
      }
    });
    palette.push({
      name: t("m.palette_dark_mode"),
      desc: t("m.optional_swatches_shown_while_the_app"),
      help: t("m.an_optional_second_palette_shown_while"),
      build: (s) => {
        s.addTextArea(
          (ta) => ta.setValue(this.plugin.settings.paletteDark).onChange((v) => {
            this.plugin.settings.paletteDark = v;
            this.savePalette();
          })
        );
      }
    });
    const enhanced = [
      {
        name: t("e.set_units"),
        desc: t("e.set_units_desc"),
        help: t("e.set_units_help"),
        build: (s) => {
          s.addTextArea(
            (ta) => ta.setValue(this.plugin.settings.units).onChange((v) => {
              this.plugin.settings.units = v;
              this.plugin.enhanced.applyUnits();
              this.savePalette();
            })
          );
        }
      },
      {
        name: t("e.set_validation_warn"),
        desc: t("e.set_validation_warn_desc"),
        help: t("e.set_validation_warn_help"),
        build: (s) => {
          s.addToggle(
            (t2) => t2.setValue(this.plugin.settings.validationWarn).onChange(async (v) => {
              this.plugin.settings.validationWarn = v;
              await this.plugin.saveSettings();
            })
          );
        }
      }
    ];
    return [
      { id: "general", label: t("e.tab_general"), rows: general },
      { id: "enhanced", label: t("e.tab_enhanced"), rows: enhanced },
      { id: "panel", label: t("m.panel"), rows: panel },
      { id: "appearance", label: t("m.appearance"), rows: appearance },
      { id: "palette", label: t("m.palette"), rows: palette }
    ];
  }
};
