<?php

namespace App\Filament\Resources\Feedback;

use App\Filament\Resources\Feedback\Pages\ManageFeedback;
use App\Models\Feedback;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\SelectColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

/** Góp ý của người học: xem, đổi trạng thái (mới / đã đọc / đã xử lý) và xóa. Người học gửi từ trang /gop-y. */
class FeedbackResource extends Resource
{
    protected static ?string $model = Feedback::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedChatBubbleLeftRight;

    protected static bool $hasTitleCaseModelLabel = false;

    protected static ?string $modelLabel = 'góp ý';

    protected static ?string $pluralModelLabel = 'Góp ý';

    private const STATUSES = ['new' => 'Mới', 'read' => 'Đã đọc', 'done' => 'Đã xử lý'];

    public static function getNavigationBadge(): ?string
    {
        return ($n = Feedback::where('status', 'new')->count()) ? (string) $n : null;
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema->components([
            TextEntry::make('user.name')->label('Người gửi')->placeholder('Ẩn danh')->description(fn (Feedback $f) => $f->user?->email),
            TextEntry::make('page')->label('Gửi từ trang')->placeholder('—'),
            TextEntry::make('created_at')->label('Thời gian')->dateTime('d/m/Y H:i'),
            TextEntry::make('comment')->label('Nội dung góp ý')->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('comment')->label('Nội dung góp ý')->limit(120)->wrap()->searchable(),
                TextColumn::make('user.name')->label('Người gửi')->placeholder('Ẩn danh'),
                TextColumn::make('page')->label('Trang')->placeholder('—')->toggleable(isToggledHiddenByDefault: true),
                SelectColumn::make('status')->label('Trạng thái')->options(self::STATUSES)->selectablePlaceholder(false),
                TextColumn::make('created_at')->label('Gửi lúc')->dateTime('d/m/Y H:i')->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')->label('Trạng thái')->options(self::STATUSES),
            ])
            ->recordActions([ViewAction::make(), DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }

    public static function canCreate(): bool { return false; }

    public static function canViewAny(): bool { return true; }

    public static function canView($record): bool { return true; }

    public static function canEdit($record): bool { return true; }

    public static function canDelete($record): bool { return true; }

    public static function canDeleteAny(): bool { return true; }

    public static function getPages(): array
    {
        return ['index' => ManageFeedback::route('/')];
    }
}
