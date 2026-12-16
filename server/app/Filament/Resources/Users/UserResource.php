<?php

namespace App\Filament\Resources\Users;

use App\Enums\UserRole;
use App\Filament\Resources\Users\Pages\ManageUsers;
use App\Models\User;
use BackedEnum;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/** Quản lý tài khoản người học: tạo, sửa (kể cả đặt lại mật khẩu, đổi vai trò), xóa. Xóa kéo theo tiến độ học của họ. */
class UserResource extends Resource
{
    protected static ?string $model = User::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedUsers;

    protected static bool $hasTitleCaseModelLabel = false;

    protected static ?string $modelLabel = 'người dùng';

    protected static ?string $pluralModelLabel = 'Người dùng';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('name')->label('Tên')->required()->maxLength(255),
            TextInput::make('email')->label('Email')->email()->required()->maxLength(255)
                ->unique(ignoreRecord: true)
                ->dehydrateStateUsing(fn (string $state): string => Str::lower(trim($state))),
            TextInput::make('password')->label('Mật khẩu')->password()->revealable()->minLength(8)
                ->required(fn (string $operation): bool => $operation === 'create')
                ->helperText(fn (string $operation): ?string => $operation === 'edit' ? 'Để trống nếu không muốn đổi.' : null)
                ->dehydrated(fn (?string $state): bool => filled($state))
                ->dehydrateStateUsing(fn (string $state): string => Hash::driver('bcrypt')->make($state)),
            Select::make('role')->label('Vai trò')->options(UserRole::class)->default(UserRole::Learner)->required(),
            Select::make('language')->label('Ngôn ngữ đang học')
                ->options(fn (): array => DB::table('languages')->orderBy('id')->pluck('native_name', 'code')->all())
                ->placeholder('Chưa chọn'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->label('Tên')->searchable(),
                TextColumn::make('email')->label('Email')->searchable(),
                TextColumn::make('role')->label('Vai trò')->badge(),
                TextColumn::make('language')->label('Ngôn ngữ')->badge()->color('gray')->placeholder('—'),
                TextColumn::make('created_at')->label('Ngày đăng ký')->dateTime('d/m/Y')->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([SelectFilter::make('role')->label('Vai trò')->options(UserRole::class)])
            ->recordActions([EditAction::make()->using(self::save(...)), DeleteAction::make()])
            ->toolbarActions([BulkActionGroup::make([DeleteBulkAction::make()])]);
    }

    /** role không nằm trong $fillable (chống gán hàng loạt từ API), nên ghi bằng forceFill. */
    public static function save(array $data, ?Model $record = null): Model
    {
        $user = ($record ?? new User)->forceFill($data);
        $user->save();

        return $user;
    }

    // UserPolicy dành cho API người học (nhận App\Models\User), không áp cho superadmin: ở CMS toàn quyền quản lý.
    public static function canViewAny(): bool
    {
        return true;
    }

    public static function canView(Model $record): bool
    {
        return true;
    }

    public static function canCreate(): bool
    {
        return true;
    }

    public static function canEdit(Model $record): bool
    {
        return true;
    }

    public static function canDelete(Model $record): bool
    {
        return true;
    }

    public static function canDeleteAny(): bool
    {
        return true;
    }

    public static function getPages(): array
    {
        return ['index' => ManageUsers::route('/')];
    }
}
